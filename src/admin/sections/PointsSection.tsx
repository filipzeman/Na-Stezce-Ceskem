import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import PointEditorModal from "../components/points/PointEditorModal";
import { getPoints } from "../services/pointDetailsService";
import { pointMetadata } from "../../config/pointMetadata";
import { normalizeText } from "../../utils/text";
import type { Point } from "../../types/point";

export default function PointsSection() {
  const [points, setPoints] = useState<Point[]>([]);
  const [editor, setEditor] = useState<{ point: Point | null } | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    getPoints()
      .then(setPoints)
      .catch((error) => {
        console.error("Could not load points:", error);
        setLoadError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const query = normalizeText(search);
  const visiblePoints = points.filter(({ point_name }) =>
    normalizeText(point_name).includes(query)
  );

  function handleSaved(point: Point, created: boolean) {
    setPoints((previous) =>
      [...previous.filter(({ id }) => id !== point.id), point].sort((a, b) => a.km - b.km)
    );
    setEditor(created ? { point } : null);
  }

  return (
    <Card title="Body na trase">
      <div className="point-list-toolbar">
        <Input
          placeholder="Vyhledat bod podle názvu…"
          aria-label="Vyhledat bod podle názvu"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Button type="button" disabled={loading} onClick={() => setEditor({ point: null })}>
          Přidat bod
        </Button>
      </div>
      {loading ? (
        <p role="status">Načítám body…</p>
      ) : loadError ? (
        <p role="alert">Body se nepodařilo načíst.</p>
      ) : visiblePoints.length ? (
        <div className="post-list">
          {visiblePoints.map((point) => (
            <article key={point.id} className="post-item point-list-row">
              <div className="post-item-main">
                <h3 title={point.point_name}>{point.point_name}</h3>
                <p>
                  {pointMetadata.categories[point.category]?.label ?? point.category} ·{" "}
                  {point.km} km
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                type="button"
                aria-label={`Upravit ${point.point_name}`}
                onClick={() => setEditor({ point })}
              >
                <Pencil size={18} aria-hidden="true" />
              </Button>
            </article>
          ))}
        </div>
      ) : (
        <p role="status">
          {search.trim() ? "Žádné body neodpovídají hledání." : "Zatím nejsou přidané žádné body."}
        </p>
      )}
      {editor && (
        <PointEditorModal
          key={editor.point?.id ?? "new"}
          existingPoint={editor.point}
          onClose={() => setEditor(null)}
          onSaved={handleSaved}
        />
      )}
    </Card>
  );
}
