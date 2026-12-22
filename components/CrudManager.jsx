"use client";

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import Button from "./Button";
import Input from "./Input";

// The whole "list + form" screen. Satellites, Missions and Ground stations all
// use this component and pass different props:
//   endpoint - API address, e.g. "/api/satellites"
//   itemName - word for one record, e.g. "satellite"
//   titleKey - field that names a record, e.g. "name"
//   fields   - inputs in the form
//   columns  - columns in the table: { label, render(item) }
//   toForm   - (optional) turns a saved record into form values
//   toBody   - (optional) turns form values into the data we send
export default function CrudManager({ endpoint, itemName, titleKey, fields, columns, toForm, toBody }) {
  const emptyForm = Object.fromEntries(fields.map((field) => [field.name, field.initial ?? ""]));

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null); // { type, text }
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const dialogRef = useRef(null);
  const formRef = useRef(null);

  // GET
  function loadItems() {
    return apiRequest(endpoint)
      .then((data) => {
        setItems(data);
        setLoadError("");
      })
      .catch((error) => setLoadError(error.message))
      .finally(() => setLoading(false));
  }

  // Runs once, when the page opens
  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
    setErrors((old) => ({ ...old, [name]: undefined }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function startEdit(item) {
    const values = toForm ? toForm(item) : item;
    setForm(Object.fromEntries(fields.map((field) => [field.name, values[field.name] ?? ""])));
    setEditingId(item._id);
    setErrors({});
    setMessage(null);
    formRef.current.scrollIntoView({ block: "nearest" });
    formRef.current.querySelector("input, select").focus();
  }

  // POST for a new record, PUT for an existing one
  function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    const url = editingId ? `${endpoint}/${editingId}` : endpoint;
    const method = editingId ? "PUT" : "POST";

    apiRequest(url, method, toBody ? toBody(form) : form)
      .then(() => {
        setMessage({ type: "good", text: editingId ? "Changes saved" : `New ${itemName} added` });
        resetForm();
        return loadItems();
      })
      .catch((error) => {
        setErrors(error.fields ?? {});
        setMessage({ type: "bad", text: error.message });
      })
      .finally(() => setSaving(false));
  }

  function askDelete(item) {
    setToDelete(item);
    dialogRef.current.showModal();
  }

  // DELETE
  function confirmDelete() {
    const item = toDelete;
    dialogRef.current.close();
    setMessage(null);

    apiRequest(`${endpoint}/${item._id}`, "DELETE")
      .then(() => {
        setMessage({ type: "good", text: `${item[titleKey]} deleted` });
        if (editingId === item._id) resetForm();
        return loadItems();
      })
      .catch((error) => setMessage({ type: "bad", text: error.message }));
  }

  const visible = items.filter((item) =>
    item[titleKey].toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="crud">
      <section className="crud-list" aria-label={`List of ${itemName}s`}>
        <Input
          label={`Search by ${titleKey}`}
          name="search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        {loading && <p className="notice">Loading…</p>}

        {loadError && (
          <div className="notice notice-bad" role="alert">
            <p>{loadError}</p>
            <Button variant="quiet" onClick={loadItems}>Try again</Button>
          </div>
        )}

        {!loading && !loadError && visible.length === 0 && (
          <p className="notice">
            {items.length === 0
              ? `There is no ${itemName} yet. Fill in the form to add the first one.`
              : `No ${itemName} matches "${search}".`}
          </p>
        )}

        {!loadError && visible.length > 0 && (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.label} scope="col" className={column.number ? "number" : undefined}>{column.label}</th>
                  ))}
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item._id} className={item._id === editingId ? "row-editing" : undefined}>
                    {columns.map((column) => (
                      <td key={column.label} className={column.number ? "number" : undefined}>{column.render(item)}</td>
                    ))}
                    <td className="row-actions">
                      <Button variant="quiet" onClick={() => startEdit(item)} aria-label={`Edit ${item[titleKey]}`}>Edit</Button>
                      <Button variant="danger-quiet" onClick={() => askDelete(item)} aria-label={`Delete ${item[titleKey]}`}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <form className="crud-form" onSubmit={handleSubmit} ref={formRef} noValidate>
        <h2>{editingId ? `Edit ${itemName}` : `Add ${itemName}`}</h2>
        {fields.map(({ initial, ...field }) => (
          <Input
            key={field.name}
            {...field}
            value={form[field.name]}
            onChange={handleChange}
            error={errors[field.name]}
          />
        ))}
        <div className="form-actions">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : editingId ? "Save changes" : `Add ${itemName}`}
          </Button>
          {editingId && <Button variant="quiet" onClick={resetForm}>Cancel</Button>}
        </div>
        <p className={`form-message ${message ? `text-${message.type}` : ""}`} role="status">
          {message?.text}
        </p>
      </form>

      <dialog ref={dialogRef} aria-labelledby="delete-title">
        <h2 id="delete-title">Delete {toDelete?.[titleKey]}?</h2>
        <p>This removes the {itemName} from the database. You cannot undo it.</p>
        <div className="form-actions">
          <Button variant="danger" onClick={confirmDelete}>Delete</Button>
          <Button variant="quiet" onClick={() => dialogRef.current.close()}>Keep</Button>
        </div>
      </dialog>
    </div>
  );
}
