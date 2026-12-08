import type { ReactNode } from 'react';
type IconName = 'grid'|'building'|'phone'|'store'|'sparkle'|'chat'|'bot'|'trend'|'wrench'|'users'|'image'|'card'|'edit'|'trash'|'close'|'check'|'info'|'alert'|'search'|'link'|'layers'|'gear'|'chevronRight'|'chevronLeft'|'star';
export interface ButtonProps { variant?: 'primary'|'secondary'|'danger'|'ghost'; size?: 'md'|'lg'; block?: boolean; icon?: IconName; disabled?: boolean; onClick?: () => void; children?: ReactNode; }
export interface IconButtonProps { icon: IconName; label: string; tone?: 'neutral'|'danger'|'plain'; onClick?: () => void; }
export interface TextFieldProps { label?: string; required?: boolean; placeholder?: string; value?: string; multiline?: boolean; type?: string; hint?: string; error?: string; children?: ReactNode; }
export interface TagProps { variant?: 'neutral'|'action'|'outline'; onRemove?: () => void; children: ReactNode; }
export interface StatusBadgeProps { status?: 'active'|'inactive'; children?: ReactNode; }
export interface TabsProps { items: { label: string; icon?: IconName }[]; active?: number; onChange?: (index: number) => void; }
export interface ToastProps { type?: 'success'|'info'|'warning'|'danger'; title: string; message?: string; onClose?: () => void; }
export interface ModalProps { title: string; confirmLabel?: string; cancelLabel?: string; onConfirm?: () => void; onCancel?: () => void; onClose?: () => void; children?: ReactNode; }
export interface ConfirmDialogProps { title: string; description?: string; confirmLabel?: string; cancelLabel?: string; onConfirm?: () => void; onCancel?: () => void; }
export interface CardProps { title?: string; subtitle?: string; footer?: ReactNode; flush?: boolean; children?: ReactNode; }
export interface DataTableProps { columns: { key: string; label: string; strong?: boolean; width?: string; render?: (value: unknown, row: Record<string, unknown>) => ReactNode }[]; rows: Record<string, unknown>[]; }
export interface PaginationProps { total: number; current?: number; }
export interface SidebarNavProps { active?: string; search?: boolean; sections?: { group: string; items: { label: string; icon: IconName }[] }[]; user?: { initials: string; name: string; role: string }; }
