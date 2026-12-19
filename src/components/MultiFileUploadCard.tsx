import type { ChangeEvent } from 'react'

import type { IntakeUploadFieldName } from '../lib/intake'
import type { SelectedFileState } from './FileUploadCard'

interface MultiFileUploadCardProps {
  accept: string
  emptyStateLabel: string
  fieldName: IntakeUploadFieldName
  hint: string
  label: string
  onChange: (
    field: IntakeUploadFieldName,
    event: ChangeEvent<HTMLInputElement>,
  ) => void
  selectedFiles: SelectedFileState[]
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function MultiFileUploadCard(props: MultiFileUploadCardProps) {
  const {
    accept,
    emptyStateLabel,
    fieldName,
    hint,
    label,
    onChange,
    selectedFiles,
  } = props
  const hasFiles = selectedFiles.length > 0

  return (
    <label className="group block cursor-pointer rounded-xl border border-[#e4e4e0] bg-white p-4 transition hover:border-[#d0d0ca] hover:bg-white">
      <input
        accept={accept}
        className="hidden"
        multiple
        name={fieldName}
        onChange={(event) => onChange(fieldName, event)}
        type="file"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.72rem] font-bold tracking-[0.08em] text-[#6b6b73]">
            {label}
          </p>
          <p className="mt-2 text-sm leading-6 text-[#6b6b73]">{hint}</p>
        </div>

        <div className="rounded-[10px] border border-[#e4e4e0] bg-[#f6f6f4] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.08em] text-[#6b6b73] transition group-hover:border-[#d0d0ca] group-hover:text-[#121212]">
          {hasFiles ? 'Replace' : 'Add Files'}
        </div>
      </div>

      {hasFiles ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {selectedFiles.map((selectedFile) => (
            <div
              className="overflow-hidden rounded-lg border border-[#e4e4e0] bg-white"
              key={`${selectedFile.file?.name ?? 'file'}-${selectedFile.file?.lastModified ?? 0}`}
            >
              {selectedFile.previewUrl ? (
                <img
                  alt={selectedFile.file ? `${selectedFile.file.name} preview` : 'File preview'}
                  className="h-32 w-full object-cover"
                  src={selectedFile.previewUrl}
                />
              ) : null}

              <div className="flex items-center justify-between gap-4 px-4 py-3 text-xs text-[#6b6b73]">
                <span className="truncate">{selectedFile.file?.name}</span>
                <span className="shrink-0">
                  {selectedFile.file ? formatFileSize(selectedFile.file.size) : null}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-[#d0d0ca] bg-[#f6f6f4] px-4 py-8 text-center text-sm text-[#6b6b73]">
          {emptyStateLabel}
        </div>
      )}
    </label>
  )
}
