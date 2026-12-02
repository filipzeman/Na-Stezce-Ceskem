import Input from "../../ui/Input";
import RichTextField from "../../ui/RichTextField";
import ImageGalleryField from "../media/ImageGalleryField";
import { pointMetadata } from "../../../config/pointMetadata";
import { categoryTypes } from "../../config/categoryTypes";
import type { Point } from "../../../types/point";
import type { PointDetails } from "../../../types/pointDetails";
import type { UploadedImage } from "../../services/mediaService";
import type { PointFields } from "../../services/pointService";

export type PointDetailsEditor = Omit<PointDetails, "images"> & { images: UploadedImage[] };

interface Props {
  point: PointFields;
  details: PointDetailsEditor;
  setPoint: (point: PointFields) => void;
  setDetails: (details: PointDetailsEditor) => void;
}

export default function PointEditorFields({ point, details, setPoint, setDetails }: Props) {
  const categories = Object.keys(pointMetadata.categories);
  const availableTypes = point.category ? (categoryTypes[point.category] ?? []) : [];

  function updatePointField<K extends keyof PointFields>(key: K, value: PointFields[K]) {
    setPoint({ ...point, [key]: value });
  }

  function updateCategory(category: Point["category"]) {
    setPoint({ ...point, category, type: categoryTypes[category]?.[0] ?? "" });
  }

  return (
    <>
      <h3 className="settings-subtitle">Základní údaje</h3>
      <Input
        label="Název"
        value={point.point_name ?? ""}
        onChange={(e) => updatePointField("point_name", e.target.value)}
      />

      <div className="input-group">
        <label className="input-label">Kategorie</label>

        <select
          className="select"
          value={point.category ?? ""}
          onChange={(e) => updateCategory(e.target.value as Point["category"])}
        >
          <option value="" disabled>
            Vyberte kategorii
          </option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {pointMetadata.categories[category as keyof typeof pointMetadata.categories].label}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label className="input-label">Typ</label>

        <select
          className="select"
          value={point.type ?? ""}
          onChange={(e) => updatePointField("type", e.target.value as Point["type"])}
        >
          <option value="" disabled>
            Vyberte typ
          </option>
          {availableTypes.map((type) => {
            return (
              <option key={type} value={type}>
                {pointMetadata.types[type as keyof typeof pointMetadata.types]?.label ?? type}
              </option>
            );
          })}
        </select>
      </div>

      <Input
        label="Kilometr"
        value={point.km ?? ""}
        type="number"
        onChange={(e) =>
          updatePointField("km", e.target.value === "" ? null : e.target.valueAsNumber)
        }
      />

      <Input
        label="Nadmořská výška"
        type="number"
        value={point.elevation ?? ""}
        onChange={(e) =>
          updatePointField("elevation", e.target.value === "" ? null : e.target.valueAsNumber)
        }
      />

      <Input
        label="Latitude"
        type="number"
        value={point.latitude ?? ""}
        onChange={(e) =>
          updatePointField("latitude", e.target.value === "" ? null : e.target.valueAsNumber)
        }
      />

      <Input
        label="Longitude"
        type="number"
        value={point.longitude ?? ""}
        onChange={(e) =>
          updatePointField("longitude", e.target.value === "" ? null : e.target.valueAsNumber)
        }
      />

      <Input
        label="Location ID"
        value={point.location_id ?? ""}
        onChange={(e) => updatePointField("location_id", e.target.value)}
      />

      <Input
        label="Location Name"
        value={point.location_name ?? ""}
        onChange={(e) => updatePointField("location_name", e.target.value)}
      />

      <div className="input-group">
        <label className="input-label">Barva značení</label>

        <select
          className="select"
          value={point.navigation_color ?? "-"}
          onChange={(e) => updatePointField("navigation_color", e.target.value)}
        >
          <option value="-">-</option>

          <option value="cervena">Červená</option>

          <option value="modra">Modrá</option>

          <option value="zelena">Zelená</option>

          <option value="zluta">Žlutá</option>
        </select>
      </div>

      <Input
        label="Číslo rozcestníku"
        value={point.crossroad_number ?? ""}
        onChange={(e) => updatePointField("crossroad_number", e.target.value)}
      />

      <h3 className="settings-subtitle">Rozšířené údaje</h3>
      <Input
        label="Telefon"
        value={details.phone || ""}
        onChange={(e) =>
          setDetails({
            ...details,
            phone: e.target.value,
          })
        }
      />

      <Input
        label="Email"
        value={details.email || ""}
        onChange={(e) =>
          setDetails({
            ...details,
            email: e.target.value,
          })
        }
      />

      <Input
        label="Web"
        value={details.website || ""}
        onChange={(e) =>
          setDetails({
            ...details,
            website: e.target.value,
          })
        }
      />

      <div className="input-group">
        <label className="input-label">Otevírací doba</label>

        <textarea
          className="textarea"
          value={details.opening_info || ""}
          onChange={(e) =>
            setDetails({
              ...details,
              opening_info: e.target.value,
            })
          }
        />
      </div>

      <RichTextField
        label="Poznámka"
        variant="faq"
        value={details.note ?? ""}
        onChange={(note) => setDetails({ ...details, note })}
      />

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={details.active}
          onChange={(e) =>
            setDetails({
              ...details,
              active: e.target.checked,
            })
          }
        />
        Aktivní
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={details.hikers_welcome || false}
          onChange={(e) =>
            setDetails({
              ...details,
              hikers_welcome: e.target.checked,
            })
          }
        />
        Hikers welcome
      </label>

      {details.point_id ? (
        <ImageGalleryField
          folder={`points/${details.point_id}`}
          value={details.images}
          onChange={(images) =>
            setDetails({
              ...details,
              images,
            })
          }
        />
      ) : (
        <p className="text-muted">Fotografie můžete přidat po uložení bodu.</p>
      )}
    </>
  );
}
