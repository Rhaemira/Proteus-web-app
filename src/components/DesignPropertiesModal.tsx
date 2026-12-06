import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SchematicProject } from '../types/proteus';

interface DesignPropertiesModalProps {
  isOpen: boolean;
  project: SchematicProject;
  onClose: () => void;
  onSave: (updates: Pick<SchematicProject, 'title' | 'author' | 'revision' | 'sheetSize'>) => void;
}

export const DesignPropertiesModal: React.FC<DesignPropertiesModalProps> = ({
  isOpen,
  project,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(project.title);
  const [author, setAuthor] = useState(project.author);
  const [revision, setRevision] = useState(project.revision);
  const [sheetSize, setSheetSize] = useState(project.sheetSize);

  useEffect(() => {
    if (isOpen) {
      setTitle(project.title);
      setAuthor(project.author);
      setRevision(project.revision);
      setSheetSize(project.sheetSize);
    }
  }, [isOpen, project]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title: title.trim() || 'Untitled Schematic',
      author: author.trim() || 'Author',
      revision: revision.trim() || '1.0',
      sheetSize,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/45 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="design-props-title">
      <form onSubmit={handleSubmit} className="w-full max-w-[400px] bg-[var(--p-chrome)] border border-[var(--p-border)] proteus-dialog-shadow text-[11px] text-[var(--p-text)]">
        <div className="px-3 py-1.5 bg-[var(--p-chrome-alt)] border-b border-[var(--p-border)] flex items-center justify-between">
          <h2 id="design-props-title" className="text-[12px] font-semibold text-[var(--p-text)]">
            Edit Design Properties
          </h2>
          <button type="button" onClick={onClose} aria-label="Close Design Properties" className="p-0.5 text-[var(--p-text-muted)] hover:text-[var(--p-text)]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2.5">
          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="dp-title" className="font-medium text-[var(--p-text)]">Design Title:</label>
            <input id="dp-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] focus:border-[var(--p-accent-border)] focus:outline-none" />
          </div>
          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="dp-author" className="font-medium text-[var(--p-text)]">Author:</label>
            <input id="dp-author" type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] focus:border-[var(--p-accent-border)] focus:outline-none" />
          </div>
          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="dp-rev" className="font-medium text-[var(--p-text)]">Revision:</label>
            <input id="dp-rev" type="text" value={revision} onChange={(e) => setRevision(e.target.value)} className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] font-mono-tabular focus:border-[var(--p-accent-border)] focus:outline-none" />
          </div>
          <div className="grid grid-cols-3 items-center gap-2">
            <label htmlFor="dp-size" className="font-medium text-[var(--p-text)]">Sheet Size:</label>
            <select id="dp-size" value={sheetSize} onChange={(e) => setSheetSize(e.target.value as 'A4' | 'A3' | 'DEFAULT')} className="col-span-2 px-2 py-1 bg-[var(--p-panel)] border border-[var(--p-border)] text-[var(--p-text)] focus:border-[var(--p-accent-border)] focus:outline-none">
              <option value="A4">A4 Landscape</option>
              <option value="A3">A3 Landscape</option>
              <option value="DEFAULT">DEFAULT (10.4&quot; x 7.2&quot;)</option>
            </select>
          </div>
        </div>

        <div className="px-3 py-2 bg-[var(--p-chrome-alt)] border-t border-[var(--p-border)] flex justify-end gap-2">
          <button type="submit" className="px-5 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-accent-hover)] font-medium text-[var(--p-text)]">OK</button>
          <button type="button" onClick={onClose} className="px-4 py-1 bg-[var(--p-panel-subtle)] border border-[var(--p-border)] hover:bg-[var(--p-panel-hover)] text-[var(--p-text)]">Cancel</button>
        </div>
      </form>
    </div>
  );
};
