"use client";

import { useState, useEffect } from "react";
import { fetchWithCache } from "@/lib/apiCache";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import { CollapsibleCard } from "@/components/CollapsibleCard";
import { InputField } from "@/components/InputField";
import { SaveButton } from "@/components/SaveButton";
import { SectionHeader } from "@/components/SectionHeader";
import { TextAreaField } from "@/components/TextAreaField";
import {
  ContentBlock,
  ContentBlocksEditor,
} from "@/components/ContentBlocksEditor";
type Job = {
  title: string;
  dept: string;
  location: string;
  type: string;
  desc: ContentBlock[];
};

const defaultFormData = {
  heading: "",
  jobsList: [] as Job[],
};

export function CareersOpenPositionsCMS() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(defaultFormData);
  const [isSaving, setIsSaving] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchWithCache("/api/careers")
      .then((json) => {
        if (json.success && json.data?.CareersOpenPositions) {
          const list = json.data.CareersOpenPositions.jobsList;
          setFormData({
            heading: json.data.CareersOpenPositions.heading || "",
            jobsList: Array.isArray(list) ? list : [],
          });
        }
      })
      .catch(console.error);
  }, []);

  const handleJobChange = <K extends keyof Job>(
    index: number,
    field: K,
    value: Job[K],
  ) => {
    setFormData((prev) => {
      const updatedList = [...prev.jobsList];

      updatedList[index] = {
        ...updatedList[index],
        [field]: value,
      };

      return {
        ...prev,
        jobsList: updatedList,
      };
    });
  };

  const addJob = () => {
    setFormData((prev) => ({
      ...prev,
      jobsList: [
        ...prev.jobsList,
        {
          title: "",
          dept: "Engineering",
          location: "",
          type: "Full-time",
          desc: [],
        },
      ],
    }));
    toast.success("Added new vacancy card");
  };

  const removeJob = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      jobsList: prev.jobsList.filter((_, i) => i !== index),
    }));
    toast.success("Removed vacancy card");
  };

  const moveJob = (fromIndex: number, toIndex: number) => {
    if (
      toIndex < 0 ||
      toIndex >= formData.jobsList.length ||
      fromIndex === toIndex
    ) {
      return;
    }
    setFormData((prev) => {
      const updated = [...prev.jobsList];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return { ...prev, jobsList: updated };
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    const toastId = toast.loading("Saving Open Positions...");
    try {
      const res = await fetch("/api/careers", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "CareersOpenPositions",
          content: formData,
        }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Open Positions saved successfully!", { id: toastId });
      } else {
        toast.error(json.error || "Save failed.", { id: toastId });
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error.", { id: toastId });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col gap-4">
      <SectionHeader
        title="Current Openings Section"
        description="Manage the heading and job listings displayed on the careers page. Add or delete openings dynamically."
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
      />
      {isOpen && (
        <div className="flex flex-col gap-6 pt-4 border-t border-gray-50">
          <InputField
            label="Section Heading"
            name="heading"
            value={formData.heading}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, heading: e.target.value }))
            }
            required
          />

          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <span className="text-sm font-bold text-gray-700">
              Open Vacancies Cards{" "}
              <span className="text-[#a0004f] font-semibold">
                ({formData.jobsList.length})
              </span>
            </span>
            <button
              type="button"
              onClick={addJob}
              className="flex items-center gap-2 px-3.5 py-2 bg-[#a0004f] hover:bg-[#8c0045] text-white rounded-lg text-xs font-semibold active:scale-95 transition-all shadow-sm cursor-pointer"
            >
              <Plus size={15} /> Add Position Card
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {formData.jobsList.length === 0 ? (
              <div className="text-center py-8 px-4 bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                <p className="text-sm text-gray-500 font-medium">
                  No open job positions listed. Click &quot;Add Position
                  Card&quot; to create a job vacancy.
                </p>
              </div>
            ) : (
              formData.jobsList.map((job, idx) => (
                <CollapsibleCard
                  key={idx}
                  count={idx + 1}
                  title={`Position Vacancy #${idx + 1}`}
                  subtitle={job.title || "Untitled Position"}
                  onDelete={() => removeJob(idx)}
                  deleteTitle="Delete Position"
                  onMoveUp={() => moveJob(idx, idx - 1)}
                  onMoveDown={() => moveJob(idx, idx + 1)}
                  canMoveUp={idx > 0}
                  canMoveDown={idx < formData.jobsList.length - 1}
                  draggable
                  onDragStart={() => setDraggedIndex(idx)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    if (dragOverIndex !== idx) setDragOverIndex(idx);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedIndex !== null) {
                      moveJob(draggedIndex, idx);
                    }
                    setDraggedIndex(null);
                    setDragOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDraggedIndex(null);
                    setDragOverIndex(null);
                  }}
                  isDragOver={dragOverIndex === idx && draggedIndex !== idx}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Job Title"
                      name={`title-${idx}`}
                      value={job.title}
                      onChange={(e) =>
                        handleJobChange(idx, "title", e.target.value)
                      }
                      required
                    />
                    <InputField
                      label="Department"
                      name={`department-${idx}`}
                      value={job.dept}
                      onChange={(e) =>
                        handleJobChange(idx, "dept", e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField
                      label="Location (City, Country)"
                      name={`location-${idx}`}
                      value={job.location}
                      onChange={(e) =>
                        handleJobChange(idx, "location", e.target.value)
                      }
                      required
                    />

                    <InputField
                      label="Employment Type (e.g. Full-time, Contract)"
                      name={`type-${idx}`}
                      value={job.type}
                      onChange={(e) =>
                        handleJobChange(idx, "type", e.target.value)
                      }
                      required
                    />
                  </div>

                  <ContentBlocksEditor
                    label="Job Description"
                    blocks={job.desc}
                    onChange={(newBlocks) =>
                      handleJobChange(idx, "desc", newBlocks)
                    }
                  />
                </CollapsibleCard>
              ))
            )}
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-50">
            <SaveButton
              onClick={handleSave}
              disabled={isSaving}
              className="w-44 h-12 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  );
}
