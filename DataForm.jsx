import { useEffect, useState } from "react";

const EMPTY_FORM = { title: "", body: "" };

export default function DataForm({ editingPost, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(
      editingPost
        ? { title: editingPost.title ?? "", body: editingPost.body ?? "" }
        : EMPTY_FORM
    );
    setErrors({});
  }, [editingPost]);

  function validate() {
    const next = {};
    if (!form.title.trim()) next.title = "Title is required.";
    else if (form.title.trim().length < 3) next.title = "Enter at least 3 characters.";
    if (!form.body.trim()) next.body = "Description is required.";
    else if (form.body.trim().length < 5) next.body = "Enter at least 5 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    onSave({
      ...(editingPost ?? {}),
      title: form.title.trim(),
      body: form.body.trim(),
      userId: editingPost?.userId ?? 1
    });
    if (!editingPost) setForm(EMPTY_FORM);
    setErrors({});
  }

  return (
    <form className="panel form" onSubmit={handleSubmit} noValidate>
      <div className="section-heading">
        <div>
          <p className="eyebrow">RECORD DETAILS</p>
          <h2>{editingPost ? "Edit record" : "Add a record"}</h2>
        </div>
        {editingPost && <span className="pill">Editing #{editingPost.id}</span>}
      </div>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. Learn React state"
        aria-invalid={Boolean(errors.title)}
        aria-describedby={errors.title ? "title-error" : undefined}
      />
      {errors.title && <p className="field-error" id="title-error">{errors.title}</p>}

      <label htmlFor="body">Description</label>
      <textarea
        id="body"
        name="body"
        rows="4"
        value={form.body}
        onChange={handleChange}
        placeholder="Write a short description..."
        aria-invalid={Boolean(errors.body)}
        aria-describedby={errors.body ? "body-error" : undefined}
      />
      {errors.body && <p className="field-error" id="body-error">{errors.body}</p>}

      <div className="form-actions">
        <button className="primary-button" type="submit">
          {editingPost ? "Save changes" : "Add record"}
        </button>
        {editingPost && (
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
