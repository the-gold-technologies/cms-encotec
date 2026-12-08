"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  GripVertical,
  Trash2,
} from "lucide-react";

interface CollapsibleCardProps {
  title: string;
  subtitle?: string;
  count?: number;
  badgeColorClass?: string;
  defaultOpen?: boolean;
  isOpen?: boolean;
  onToggle?: () => void;
  onDelete?: () => void;
  deleteTitle?: string;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragOver?: boolean;
  children: React.ReactNode;
}

function extractCount(title: string): number | undefined {
  const match = title.match(/#?(\d+)\s*$/);
  return match ? Number(match[1]) : undefined;
}

/**
 * Reusable collapsible card for CMS array items, closed by default.
 */
export function CollapsibleCard({
  title,
  subtitle,
  count,
  badgeColorClass = "text-[#a0004f]",
  defaultOpen = false,
  isOpen: controlledOpen,
  onToggle,
  onDelete,
  deleteTitle = "Delete",
  onMoveUp,
  onMoveDown,
  canMoveUp = true,
  canMoveDown = true,
  draggable = false,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDragOver = false,
  children,
}: CollapsibleCardProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const displayCount = count ?? extractCount(title);

  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      className={`bg-white border rounded-2xl overflow-hidden shadow-xs transition-all ${
        isDragOver
          ? "border-[#a0004f] ring-2 ring-[#a0004f]/20"
          : "border-gray-200/80"
      }`}
    >
      <div
        onClick={handleToggle}
        className="w-full p-4 px-5 bg-gray-50/70 hover:bg-gray-100/70 transition-colors flex items-center justify-between cursor-pointer select-none gap-3"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {draggable && (
            <GripVertical
              size={14}
              className="text-gray-400 cursor-grab active:cursor-grabbing shrink-0"
            />
          )}
          {displayCount !== undefined && (
            <span
              className={`inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-gray-200/70 text-xs font-bold shrink-0 ${badgeColorClass}`}
            >
              {displayCount}
            </span>
          )}
          {subtitle ? (
            <span className="text-xs font-semibold text-gray-800 truncate">
              {subtitle}
            </span>
          ) : (
            displayCount === undefined && (
              <span
                className={`text-[10px] font-bold uppercase tracking-wider shrink-0 ${badgeColorClass}`}
              >
                {title}
              </span>
            )
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {(onMoveUp || onMoveDown) && (
            <div className="flex items-center gap-0.5 mr-1">
              {onMoveUp && (
                <button
                  type="button"
                  disabled={!canMoveUp}
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveUp();
                  }}
                  className="flex items-center justify-center w-7 h-7 text-gray-400 hover:text-gray-700 hover:bg-gray-200/70 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  title="Move Up"
                >
                  <ArrowUp size={13} />
                </button>
              )}
              {onMoveDown && (
                <button
                  type="button"
                  disabled={!canMoveDown}
                  onClick={(e) => {
                    e.stopPropagation();
                    onMoveDown();
                  }}
                  className="flex items-center justify-center w-7 h-7 text-gray-400 hover:text-gray-700 hover:bg-gray-200/70 rounded-lg transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                  title="Move Down"
                >
                  <ArrowDown size={13} />
                </button>
              )}
            </div>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="flex items-center justify-center w-7 h-7 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
              title={deleteTitle}
            >
              <Trash2 size={13} />
            </button>
          )}
          <div className="p-0.5">
            <ChevronDown
              size={16}
              className={`text-gray-400 transition-transform duration-300 ${
                isOpen ? "rotate-180 text-gray-700" : "rotate-0"
              }`}
            />
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="p-6 border-t border-gray-100 flex flex-col gap-4 bg-white">
          {children}
        </div>
      )}
    </div>
  );
}
