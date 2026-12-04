import { useEffect, useId, useRef, useState } from "react";
import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import PointEditorFields, { type PointDetailsEditor } from "./PointEditorFields";
import { categoryTypes } from "../../config/categoryTypes";
import { createPoint, updatePoint, type PointFields } from "../../services/pointService";
import { getPointDetails, savePointDetails } from "../../services/pointDetailsService";
import { toUploadedImage } from "../../services/mediaService";
import { slugify } from "../../../utils/slugify";
import type { Point } from "../../../types/point";

const emptyPoint: PointFields = {
  point_name: "",
  category: "",
  type: "",
  km: null,
  latitude: null,
  longitude: null,
  elevation: null,
  navigation_color: null,
  crossroad_number: null,
  location_id: null,
  location_name: null,
};

function validatePoint(point: PointFields) {
  if (!point.point_name.trim()) return "Zadejte název bodu.";
  if (!point.category || !point.type || !categoryTypes[point.category]?.includes(point.type)) {
    return "Vyberte kategorii a odpovídající typ bodu.";
  }
  if (point.km === null || !Number.isFinite(point.km) || point.km < 0) {
    return "Zadejte platný kilometr trasy.";
  }
  if (
    point.latitude === null ||
    !Number.isFinite(point.latitude) ||
    Math.abs(point.latitude) > 90
  ) {
    return "Zadejte zeměpisnou šířku od −90 do 90.";
  }
  if (
    point.longitude === null ||
    !Number.isFinite(point.longitude) ||
    Math.abs(point.longitude) > 180
  ) {
    return "Zadejte zeměpisnou délku od −180 do 180.";
  }
  if (point.elevation != null && !Number.isSafeInteger(point.elevation)) {
    return "Nadmořskou výšku zadejte v celých metrech.";
  }
  if (
    Boolean(point.location_id) !== Boolean(point.location_name) ||
    (point.location_id && !slugify(point.location_id).match(/[a-z0-9]/))
  ) {
    return "Vyplňte platné Location ID i Location Name, nebo obě pole nechte prázdná.";
  }
}

const emptyDetails: PointDetailsEditor = {
  point_id: "",
  images: [],
  active: true,
  hikers_welcome: false,
};

export default function PointEditorModal({
  existingPoint,
  onClose,
  onSaved,
}: {
  existingPoint: Point | null;
  onClose: () => void;
  onSaved: (point: Point, created: boolean) => void;
}) {
  const pointId = existingPoint?.id;
  const [creationKey] = useState(() => crypto.randomUUID());
  const [point, setPoint] = useState<PointFields>(existingPoint ?? emptyPoint);
  const [details, setDetails] = useState<PointDetailsEditor | null>(pointId ? null : emptyDetails);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const initialDetails = useRef<PointDetailsEditor>(emptyDetails);
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pointId) return;
    let cancelled = false;
    getPointDetails(pointId)
      .then((data) => {
        if (cancelled) return;
        const loaded = {
          point_id: pointId,
          phone: data?.phone ?? "",
          email: data?.email ?? "",
          website: data?.website ?? "",
          opening_info: data?.opening_info ?? "",
          note: data?.note ?? "",
          hikers_welcome: data?.hikers_welcome ?? false,
          active: data?.active ?? true,
          images: data?.images?.map(toUploadedImage) ?? [],
        };
        initialDetails.current = loaded;
        setDetails(loaded);
      })
      .catch((cause) => {
        if (cancelled) return;
        console.error("Could not load point details:", cause);
        setError("Podrobnosti bodu se nepodařilo načíst.");
      });
    return () => {
      cancelled = true;
    };
  }, [pointId]);

  const ready = details !== null;
  useEffect(() => {
    if (ready) formRef.current?.focus();
  }, [ready]);

  function close() {
    if (saving) return;
    const dirty =
      JSON.stringify(point) !== JSON.stringify(existingPoint ?? emptyPoint) ||
      (details !== null && JSON.stringify(details) !== JSON.stringify(initialDetails.current));
    if (!dirty || window.confirm("Zahodit neuložené změny bodu?")) onClose();
  }

  async function handleSave(event: React.FormEvent) {
    event.preventDefault();
    if (saving || !details) return;
    const values = {
      ...point,
      point_name: point.point_name.trim(),
      location_id: point.location_id?.trim() || null,
      location_name: point.location_name?.trim() || null,
    };
    if (!pointId) {
      const validationError = validatePoint(values);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    setSaving(true);
    setError("");
    try {
      if (pointId) {
        const updated = await updatePoint(pointId, values);
        await savePointDetails({
          ...details,
          location_id: updated.location_id,
          location_name: updated.location_name,
          images: details.images.map((image) => image.path),
        });
        onSaved(updated, false);
      } else {
        const created = await createPoint(creationKey, values, {
          active: details.active,
          hikers_welcome: details.hikers_welcome,
          phone: details.phone,
          email: details.email,
          website: details.website,
          opening_info: details.opening_info,
          note: details.note,
        });
        onSaved(created, true);
      }
    } catch (cause) {
      console.error("Could not save point:", cause);
      setError("Bod se nepodařilo uložit. Zadané údaje zůstaly ve formuláři.");
    } finally {
      setSaving(false);
    }
  }

  const title = existingPoint ? `Upravit bod: ${existingPoint.point_name}` : "Přidat bod";

  return (
    <Modal
      open
      title={title}
      onClose={close}
      footer={
        <div className="settings-actions">
          <Button type="button" variant="secondary" disabled={saving} onClick={close}>
            Zrušit
          </Button>
          <Button type="submit" form={formId} disabled={saving || !details}>
            {saving ? "Ukládám..." : "Uložit"}
          </Button>
        </div>
      }
    >
      {details ? (
        <form
          id={formId}
          ref={formRef}
          tabIndex={-1}
          aria-label={title}
          className="settings-form"
          onSubmit={handleSave}
          noValidate
        >
          <PointEditorFields
            point={point}
            details={details}
            setPoint={setPoint}
            setDetails={setDetails}
          />
        </form>
      ) : (
        !error && <p role="status">Načítám podrobnosti…</p>
      )}
      {error && (
        <p className="input-error" role="alert">
          {error}
        </p>
      )}
    </Modal>
  );
}
