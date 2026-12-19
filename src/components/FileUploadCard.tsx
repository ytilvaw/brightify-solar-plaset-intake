import type { ChangeEvent } from 'react'

import type { FileFieldName } from '../lib/intake'

export interface SelectedFileState {
  file: File | null
  previewUrl: string | null
}

interface FileUploadCardProps {
  accept: string
  emptyStateLabel: string
  fieldName: FileFieldName
  hint: string
  inputId?: string
  label: string
  onChange: (field: FileFieldName, event: ChangeEvent<HTMLInputElement>) => void
  selected: SelectedFileState
  showLabel?: boolean
}

function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function FileUploadCard(props: FileUploadCardProps) {
  const {
    accept,
    emptyStateLabel,
    fieldName,
    hint,
    inputId,
    label,
    onChange,
    selected,
    showLabel = true,
  } = props
  const isImagePreview = Boolean(selected.file?.type.startsWith('image/') && selected.previewUrl)

  return (
    <label className="group block cursor-pointer rounded-xl border border-[#e4e4e0] bg-white p-4 transition hover:border-[#d0d0ca] hover:bg-white">
      <input
        accept={accept}
        className="hidden"
        id={inputId}
        name={fieldName}
        onChange={(event) => onChange(fieldName, event)}
        type="file"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          {showLabel ? (
            <p className="text-[0.72rem] font-bold tracking-[0.08em] text-[#6b6b73]">
              {label}
            </p>
          ) : null}
          <p className={`${showLabel ? 'mt-2 ' : ''}text-sm leading-6 text-[#6b6b73]`}>
            {hint}
          </p>
        </div>

        <div className="rounded-[10px] border border-[#e4e4e0] bg-[#f6f6f4] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.08em] text-[#6b6b73] transition group-hover:border-[#d0d0ca] group-hover:text-[#121212]">
          {selected.file ? 'Replace' : 'Add'}
        </div>
      </div>

      {isImagePreview ? (
        <div className="mt-4 overflow-hidden rounded-lg border border-[#e4e4e0] bg-white">
          <img
            alt={selected.file ? `${label} preview` : `${label} preview`}
            className="h-44 w-full object-cover"
            src={selected.previewUrl ?? undefined}
          />
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-xs text-[#6b6b73]">
            <span className="truncate">{selected.file?.name}</span>
            <span>{selected.file ? formatFileSize(selected.file.size) : null}</span>
          </div>
        </div>
      ) : selected.file ? (
        <div className="mt-4 rounded-lg border border-[#e4e4e0] bg-white px-4 py-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[0.72rem] font-bold tracking-[0.08em] text-[#6b6b73]">
                File Attached
              </p>
              <p className="mt-2 text-sm font-medium text-[#121212]">{selected.file.name}</p>
            </div>
            <div className="rounded-[10px] border border-[#e4e4e0] bg-[#f6f6f4] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.08em] text-[#6b6b73]">
              {formatFileSize(selected.file.size)}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-lg border border-dashed border-[#d0d0ca] bg-[#f6f6f4] px-4 py-8 text-center text-sm text-[#6b6b73]">
          {emptyStateLabel}
        </div>
      )}
    </label>
  )
}
