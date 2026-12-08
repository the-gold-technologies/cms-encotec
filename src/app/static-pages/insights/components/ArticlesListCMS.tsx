"use client";

import { useState, useEffect } from "react";
import { fetchWithCache } from "@/lib/apiCache";
import { Plus, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import toast from "react-hot-toast";
import { InputField } from "@/components/InputField";
import { TextAreaField } from "@/components/TextAreaField";
import { SaveButton } from "@/components/SaveButton";
import { SectionHeader } from "@/components/SectionHeader";
import { ContentBlocksEditor } from "@/components/ContentBlocksEditor";
import { ImagePickerField } from "@/components/ImagePickerField";
import { uploadFiles } from "@/lib/uploadHelpers";

const defaultFormData = {
  emptyMessage: "",
  caseStudiesTagline: "Proven Field Engineering",
  caseStudiesHeading: "Case Studies",
  caseStudiesSubtitle:
    "Real-world plant turnarounds, commissioning feats, and efficiency audits across thermal and renewable infrastructure.",
  caseStudiesViewAllText: "View All Case Studies",

  newsTagline: "Corporate & Industry Updates",
  newsHeading: "News & Announcements",
  newsSubtitle:
    "Stay updated with corporate milestones, contract awards, and energy sector developments.",
  newsViewAllText: "View All News",

  blogsTagline: "Engineering Thought Leadership",
  blogsHeading: "Blogs & Technical Articles",
  blogsSubtitle:
    "Insightful engineering commentary on the owner’s mindset, the renewable transition, and critical utility care.",
  blogsViewAllText: "View All Articles",
  caseStudiesCtaTagline: "Have a Complex Power Asset Challenge?",
  caseStudiesCtaHeading:
    "Let our engineering specialists review your plant specs.",
  caseStudiesCtaDescription:
    "From supercritical boiler turnarounds to EHV substation diagnostics, Encotec delivers owner-mindset stewardship for mission-critical infrastructure.",
  caseStudiesCtaButtonText: "Contact Our Engineers",
  caseStudiesCtaButtonLink: "/contact",

  newsCtaTagline: "Press & Media Relations",
  newsCtaHeading: "Need official commentary or executive interviews?",
  newsCtaDescription:
    "Reach out to Encotec’s communications office for official statements, media packs, and event participation.",
  newsCtaButtonText: "Get In Touch",
  newsCtaButtonLink: "/contact",

  blogsCtaTagline: "Engineering Thought Leadership",
  blogsCtaHeading: "Want deeper technical insights directly in your inbox?",
  blogsCtaDescription:
    "Connect with our advisory teams to receive whitepapers, turbine performance analyses, and power grid modernization frameworks.",
  blogsCtaButtonText: "Contact Advisory Team",
  blogsCtaButtonLink: "/contact",
  articles: [
    {
      id: 1,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          items: [
            "Zero lost-time incidents during the entire 18-month execution phase.",
            "Achieved 100% first-time-right welding quality on critical high-pressure joints.",
            "Completed the commissioning phase 2 weeks ahead of the baseline schedule.",
          ],
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 2,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          items: [
            "Precision Maintenance: From the boilers and turbines to the critical balance of plant (BOP) equipment.",
            "Smart Planning: We utilize condition monitoring and meticulous O&M planning to address potential issues before they cause downtime.",
            "Expert Overhauling: We manage both annual and major capital overhauling, ensuring the plant's long-term health and performance.",
          ],
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 3,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          items: [
            "Site-Specific Design: We started with a detailed design review tailored to the unique site conditions.",
            "Full-Scale Erection: Our engineers handled the mounting of polycrystalline modules, complex cabling, and the installation of array junction boxes and inverters.",
            "Grid Readiness: We concluded with rigorous testing and commissioning, ensuring the project was perfectly synchronized with the grid.",
          ],
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 4,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          items: [
            "High-Voltage Assets: Operation and maintenance of both Air Insulated (AIS) and Gas Insulated (GIS) substations.",
            "Uninterrupted Support: Managing DG sets and critical terminal blocks to ensure power is always available, even in emergencies.",
            "Safety First: Our work includes managing Fire Protection Systems (FPS) and Public Health Engineering (PHE) for both landside and airside facilities.",
          ],
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 5,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 6,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 7,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 8,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 9,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 10,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 11,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 12,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
    {
      id: 13,
      slug: "",
      title: "",
      category: "",
      description: "",
      date: "",
      location: "",
      readTime: "",
      image: "",
      content: [
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
        {
          type: "",
          text: "",
        },
      ],
    },
  ],
};

export function ArticlesListCMS() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(defaultFormData);
  const [isSaving, setIsSaving] = useState(false);
  const [activeCategoryFilter, setActiveCategoryFilter] =
    useState<string>("All");
  const [expandedArticles, setExpandedArticles] = useState<
    Record<number, boolean>
  >({});

  useEffect(() => {
    fetchWithCache("/api/insights")
      .then((json) => {
        if (json.success && json.data?.ArticlesList) {
          setFormData({ ...defaultFormData, ...json.data.ArticlesList });
        }
      })
      .catch(console.error);
  }, []);

  const handleConfigFieldChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleEmptyMessageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, emptyMessage: value }));
  };

  const handleArticleFieldChange = (
    articleId: number,
    field: string,
    value: any,
  ) => {
    setFormData((prev) => {
      const updatedList = prev.articles.map((art: any) =>
        art.id === articleId ? { ...art, [field]: value } : art,
      );
      return { ...prev, articles: updatedList };
    });
  };

  const handleContentBlocksChange = (articleId: number, newBlocks: any[]) => {
    setFormData((prev) => {
      const updatedList = prev.articles.map((art: any) =>
        art.id === articleId ? { ...art, content: newBlocks } : art,
      );
      return { ...prev, articles: updatedList };
    });
  };

  const addArticle = (category: string = "News") => {
    setFormData((prev) => {
      let maxId =
        prev.articles.length > 0
          ? Math.max(...prev.articles.map((a: any) => a.id || 0))
          : 0;
      const today = new Date();
      const monthYear = today.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      maxId += 1;
      const slugPrefix = category.toLowerCase().replace(/\s+/g, "-");
      const newItem = {
        id: maxId,
        slug: `new-${slugPrefix}-${maxId}`,
        title: `New ${category} Article ${maxId}`,
        category: category,
        description: `Summary overview for new ${category.toLowerCase()} article...`,
        date: monthYear,
        location: category === "Case Study" ? "India" : "",
        readTime: category === "Blog" ? "5 min read" : "",
        image:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2400",
        content: [
          {
            type: "paragraph",
            text: "Write article introduction paragraph here...",
          },
          { type: "heading", text: "Why It Matters to Encotec" },
          {
            type: "paragraph",
            text: "Explain the technical relevance and business impact...",
          },
        ],
      };

      return {
        ...prev,
        articles: [newItem, ...prev.articles], // Prepend new article to top
      };
    });

    toast.success(`Added new ${category} article slot!`);
  };

  const removeArticle = (articleId: number) => {
    if (formData.articles.length <= 1) {
      toast.error("At least one article is required");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      articles: prev.articles.filter((a: any) => a.id !== articleId),
    }));
    toast.success("Article removed");
  };

  const toggleCollapse = (articleId: number) => {
    setExpandedArticles((prev) => ({
      ...prev,
      [articleId]: !prev[articleId],
    }));
  };

  const setAllCollapsed = (collapsed: boolean) => {
    if (collapsed) {
      setExpandedArticles({});
      return;
    }
    const newState: Record<number, boolean> = {};
    formData.articles.forEach((a: any) => {
      newState[a.id] = true;
    });
    setExpandedArticles(newState);
  };

  const handleSave = async () => {
    // Check if any articles have JSON syntax errors
    const errors: string[] = [];
    formData.articles.forEach((art: any, i: number) => {
      if (art.rawContent) {
        try {
          JSON.parse(art.rawContent);
        } catch (e) {
          errors.push(
            `Article #${i + 1} (${art.title}) has invalid Content JSON syntax`,
          );
        }
      }
    });

    if (errors.length > 0) {
      errors.forEach((err) => toast.error(err));
      return;
    }

    setIsSaving(true);
    const toastId = toast.loading("Saving Insights & Case Studies List...");
    try {
      // Upload any File objects in article cover images
      const imageSources = formData.articles.map((art: any) => art.image);
      const uploadedUrls = await uploadFiles(imageSources);

      const cleanArticles = formData.articles.map((art: any, i: number) => {
        const { rawContent, ...rest } = art;
        return {
          ...rest,
          image:
            uploadedUrls[i] || (typeof art.image === "string" ? art.image : ""),
        };
      });

      const res = await fetch("/api/insights", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "ArticlesList",
          content: {
            ...formData,
            articles: cleanArticles,
          },
        }),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Insights list saved successfully!", { id: toastId });
        setFormData((prev) => ({ ...prev, articles: cleanArticles }));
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

  // Filter displayed articles
  const filteredArticles = formData.articles.filter((art: any) => {
    if (activeCategoryFilter === "All") return true;
    return art.category === activeCategoryFilter;
  });

  const countCaseStudies = formData.articles.filter(
    (a: any) => a.category === "Case Study",
  ).length;
  const countNews = formData.articles.filter(
    (a: any) => a.category === "News",
  ).length;
  const countBlogs = formData.articles.filter(
    (a: any) => a.category === "Blog",
  ).length;

  const renderAddButton = () => (
    <button
      type="button"
      onClick={() => addArticle("News")}
      className="flex items-center gap-1.5 text-xs font-semibold text-white bg-brand-pink hover:bg-[#a0004f] active:scale-95 transition-all px-3.5 py-2 rounded-lg shadow-sm cursor-pointer"
    >
      <Plus size={14} />
      <span>Add Article</span>
    </button>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col gap-4">
      <SectionHeader
        title="Insights list (Case Studies, News & Blogs)"
        description="Manage the complete directory of case studies, news updates, and blog articles."
        isOpen={isOpen}
        onToggle={() => setIsOpen(!isOpen)}
      />

      {isOpen && (
        <div className="flex flex-col gap-6 pt-4 border-t border-gray-50">
          <InputField
            label="Empty Category Grid Message"
            name="emptyMessage"
            value={formData.emptyMessage || ""}
            onChange={handleEmptyMessageChange}
            placeholder="e.g. No insights found for this category."
            required
          />

          <div className="p-6 bg-gray-50/60 rounded-xl border border-gray-200 flex flex-col gap-6">
            <h4 className="text-sm font-bold text-gray-900 border-b border-gray-200 pb-2">
              Category Sections Headings & Descriptions (Overview & Category
              Pages)
            </h4>

            {/* Case Studies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Case Studies Tagline"
                name="caseStudiesTagline"
                value={(formData as any).caseStudiesTagline || ""}
                onChange={(e) =>
                  handleConfigFieldChange("caseStudiesTagline", e.target.value)
                }
                placeholder="e.g. Proven Field Engineering"
              />
              <InputField
                label="Case Studies Section Heading"
                name="caseStudiesHeading"
                value={(formData as any).caseStudiesHeading || ""}
                onChange={(e) =>
                  handleConfigFieldChange("caseStudiesHeading", e.target.value)
                }
                placeholder="e.g. Case Studies"
              />
              <InputField
                label="Case Studies View All Button Label"
                name="caseStudiesViewAllText"
                value={(formData as any).caseStudiesViewAllText || ""}
                onChange={(e) =>
                  handleConfigFieldChange(
                    "caseStudiesViewAllText",
                    e.target.value,
                  )
                }
                placeholder="e.g. View All Case Studies"
              />
              <div className="md:col-span-2">
                <TextAreaField
                  label="Case Studies Subtitle / Description"
                  name="caseStudiesSubtitle"
                  value={(formData as any).caseStudiesSubtitle || ""}
                  onChange={(e) =>
                    handleConfigFieldChange(
                      "caseStudiesSubtitle",
                      e.target.value,
                    )
                  }
                  placeholder="e.g. Real-world plant turnarounds, commissioning feats, and efficiency audits across thermal and renewable infrastructure."
                />
              </div>
              {/* Case Studies Subpage Bottom CTA Banner */}
              <div className="md:col-span-2 pt-2 border-t border-gray-100 flex flex-col gap-3">
                <span className="text-xs font-bold text-brand-pink uppercase tracking-wider">
                  Case Studies Page Bottom CTA Banner
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="CTA Tagline"
                    value={(formData as any).caseStudiesCtaTagline || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "caseStudiesCtaTagline",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Have a Complex Power Asset Challenge?"
                  />
                  <InputField
                    label="CTA Heading"
                    value={(formData as any).caseStudiesCtaHeading || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "caseStudiesCtaHeading",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Let our engineering specialists review your plant specs."
                  />
                  <InputField
                    label="CTA Button Label"
                    value={(formData as any).caseStudiesCtaButtonText || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "caseStudiesCtaButtonText",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Contact Our Engineers"
                  />
                  <InputField
                    label="CTA Button Link URL"
                    value={(formData as any).caseStudiesCtaButtonLink || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "caseStudiesCtaButtonLink",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. /contact"
                  />
                  <div className="md:col-span-2">
                    <TextAreaField
                      label="CTA Description Summary"
                      value={(formData as any).caseStudiesCtaDescription || ""}
                      onChange={(e) =>
                        handleConfigFieldChange(
                          "caseStudiesCtaDescription",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. From supercritical boiler turnarounds to EHV substation diagnostics, Encotec delivers owner-mindset stewardship for mission-critical infrastructure."
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* News */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <InputField
                label="News Tagline"
                name="newsTagline"
                value={(formData as any).newsTagline || ""}
                onChange={(e) =>
                  handleConfigFieldChange("newsTagline", e.target.value)
                }
                placeholder="e.g. Corporate & Industry Updates"
              />
              <InputField
                label="News Section Heading"
                name="newsHeading"
                value={(formData as any).newsHeading || ""}
                onChange={(e) =>
                  handleConfigFieldChange("newsHeading", e.target.value)
                }
                placeholder="e.g. News & Announcements"
              />
              <InputField
                label="News View All Button Label"
                name="newsViewAllText"
                value={(formData as any).newsViewAllText || ""}
                onChange={(e) =>
                  handleConfigFieldChange("newsViewAllText", e.target.value)
                }
                placeholder="e.g. View All News"
              />
              <div className="md:col-span-2">
                <TextAreaField
                  label="News Subtitle / Description"
                  name="newsSubtitle"
                  value={(formData as any).newsSubtitle || ""}
                  onChange={(e) =>
                    handleConfigFieldChange("newsSubtitle", e.target.value)
                  }
                  placeholder="e.g. Stay updated with corporate milestones, contract awards, and energy sector developments."
                />
              </div>
              {/* News Subpage Bottom CTA Banner */}
              <div className="md:col-span-2 pt-2 border-t border-gray-100 flex flex-col gap-3">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  News & Updates Page Bottom CTA Banner
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="CTA Tagline"
                    value={(formData as any).newsCtaTagline || ""}
                    onChange={(e) =>
                      handleConfigFieldChange("newsCtaTagline", e.target.value)
                    }
                    placeholder="e.g. Press & Media Relations"
                  />
                  <InputField
                    label="CTA Heading"
                    value={(formData as any).newsCtaHeading || ""}
                    onChange={(e) =>
                      handleConfigFieldChange("newsCtaHeading", e.target.value)
                    }
                    placeholder="e.g. Need official commentary or executive interviews?"
                  />
                  <InputField
                    label="CTA Button Label"
                    value={(formData as any).newsCtaButtonText || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "newsCtaButtonText",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Get In Touch"
                  />
                  <InputField
                    label="CTA Button Link URL"
                    value={(formData as any).newsCtaButtonLink || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "newsCtaButtonLink",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. /contact"
                  />
                  <div className="md:col-span-2">
                    <TextAreaField
                      label="CTA Description Summary"
                      value={(formData as any).newsCtaDescription || ""}
                      onChange={(e) =>
                        handleConfigFieldChange(
                          "newsCtaDescription",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. Reach out to Encotec’s communications office for official statements, media packs, and event participation."
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Blogs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              <InputField
                label="Blogs Tagline"
                name="blogsTagline"
                value={(formData as any).blogsTagline || ""}
                onChange={(e) =>
                  handleConfigFieldChange("blogsTagline", e.target.value)
                }
                placeholder="e.g. Engineering Thought Leadership"
              />
              <InputField
                label="Blogs Section Heading"
                name="blogsHeading"
                value={(formData as any).blogsHeading || ""}
                onChange={(e) =>
                  handleConfigFieldChange("blogsHeading", e.target.value)
                }
                placeholder="e.g. Blogs & Technical Articles"
              />
              <InputField
                label="Blogs View All Button Label"
                name="blogsViewAllText"
                value={(formData as any).blogsViewAllText || ""}
                onChange={(e) =>
                  handleConfigFieldChange("blogsViewAllText", e.target.value)
                }
                placeholder="e.g. View All Articles"
              />
              <div className="md:col-span-2">
                <TextAreaField
                  label="Blogs Subtitle / Description"
                  name="blogsSubtitle"
                  value={(formData as any).blogsSubtitle || ""}
                  onChange={(e) =>
                    handleConfigFieldChange("blogsSubtitle", e.target.value)
                  }
                  placeholder="e.g. Insightful engineering commentary on the owner’s mindset, the renewable transition, and critical utility care."
                />
              </div>
              {/* Blogs Subpage Bottom CTA Banner */}
              <div className="md:col-span-2 pt-2 border-t border-gray-100 flex flex-col gap-3">
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  Blogs & Articles Page Bottom CTA Banner
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <InputField
                    label="CTA Tagline"
                    value={(formData as any).blogsCtaTagline || ""}
                    onChange={(e) =>
                      handleConfigFieldChange("blogsCtaTagline", e.target.value)
                    }
                    placeholder="e.g. Engineering Thought Leadership"
                  />
                  <InputField
                    label="CTA Heading"
                    value={(formData as any).blogsCtaHeading || ""}
                    onChange={(e) =>
                      handleConfigFieldChange("blogsCtaHeading", e.target.value)
                    }
                    placeholder="e.g. Want deeper technical insights directly in your inbox?"
                  />
                  <InputField
                    label="CTA Button Label"
                    value={(formData as any).blogsCtaButtonText || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "blogsCtaButtonText",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. Contact Advisory Team"
                  />
                  <InputField
                    label="CTA Button Link URL"
                    value={(formData as any).blogsCtaButtonLink || ""}
                    onChange={(e) =>
                      handleConfigFieldChange(
                        "blogsCtaButtonLink",
                        e.target.value,
                      )
                    }
                    placeholder="e.g. /contact"
                  />
                  <div className="md:col-span-2">
                    <TextAreaField
                      label="CTA Description Summary"
                      value={(formData as any).blogsCtaDescription || ""}
                      onChange={(e) =>
                        handleConfigFieldChange(
                          "blogsCtaDescription",
                          e.target.value,
                        )
                      }
                      placeholder="e.g. Connect with our advisory teams to receive whitepapers, turbine performance analyses, and power grid modernization frameworks."
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top Control Bar: Articles Count, Filters & Add Button */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-gray-800">
                Articles ({formData.articles.length})
              </span>
              <div className="flex items-center gap-1.5 ml-2">
                {[
                  { label: "All", count: formData.articles.length },
                  { label: "Case Study", count: countCaseStudies },
                  { label: "News", count: countNews },
                  { label: "Blog", count: countBlogs },
                ].map((cat) => (
                  <button
                    key={cat.label}
                    type="button"
                    onClick={() => setActiveCategoryFilter(cat.label)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      activeCategoryFilter === cat.label
                        ? "bg-brand-pink text-white shadow-xs"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs mr-2">
                <button
                  type="button"
                  onClick={() => setAllCollapsed(true)}
                  className="px-2 py-1 text-gray-500 hover:text-gray-900 font-medium hover:bg-gray-100 rounded"
                >
                  Collapse All
                </button>
                <span className="text-gray-300">|</span>
                <button
                  type="button"
                  onClick={() => setAllCollapsed(false)}
                  className="px-2 py-1 text-gray-500 hover:text-gray-900 font-medium hover:bg-gray-100 rounded"
                >
                  Expand All
                </button>
              </div>

              {renderAddButton()}
            </div>
          </div>

          {/* Articles List */}
          <div className="flex flex-col gap-6">
            {filteredArticles.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-500 text-sm">
                No articles match category filter &quot;{activeCategoryFilter}
                &quot;.
              </div>
            ) : (
              filteredArticles.map((art: any) => {
                const isCollapsed = !expandedArticles[art.id];
                return (
                  <div
                    key={art.id}
                    className="p-6 border border-gray-200 rounded-xl flex flex-col gap-4 relative bg-gray-50/20 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            art.category === "Case Study"
                              ? "bg-blue-100 text-blue-700"
                              : art.category === "News"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-purple-100 text-purple-700"
                          }`}
                        >
                          {art.category || "Uncategorized"}
                        </span>
                        <h4 className="text-sm font-bold text-gray-900 truncate max-w-md">
                          {art.title || "Untitled Article"}
                        </h4>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => toggleCollapse(art.id)}
                          className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-200/60 rounded-lg transition-colors"
                          title={
                            isCollapsed ? "Expand Article" : "Collapse Article"
                          }
                        >
                          {isCollapsed ? (
                            <ChevronDown size={18} />
                          ) : (
                            <ChevronUp size={18} />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeArticle(art.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove Article"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {!isCollapsed && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <InputField
                            label="Article Title"
                            value={art.title}
                            onChange={(e) =>
                              handleArticleFieldChange(
                                art.id,
                                "title",
                                e.target.value,
                              )
                            }
                            placeholder="e.g. Obra 'C' Thermal Plant Erection & Commissioning"
                            required
                          />

                          <div className="flex flex-col gap-2">
                            <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                              Category
                            </label>
                            <select
                              value={art.category}
                              onChange={(e) =>
                                handleArticleFieldChange(
                                  art.id,
                                  "category",
                                  e.target.value,
                                )
                              }
                              className="w-full px-4 py-3 bg-white border border-gray-200 focus:outline-none focus:border-brand-pink transition-colors text-sm rounded-lg"
                            >
                              <option value="Case Study">Case Study</option>
                              <option value="News">News</option>
                              <option value="Blog">Blog</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                          <InputField
                            label="Unique URL Slug"
                            value={art.slug}
                            onChange={(e) =>
                              handleArticleFieldChange(
                                art.id,
                                "slug",
                                e.target.value,
                              )
                            }
                            placeholder="e.g. obra-c-thermal-success"
                            required
                          />

                          <ImagePickerField
                            label="Article Cover Image"
                            value={art.image}
                            onChange={(file) =>
                              handleArticleFieldChange(art.id, "image", file)
                            }
                            sublabel="Drag and drop or browse cover image file"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <InputField
                            label="Display Date (e.g. August 17, 2026)"
                            value={art.date}
                            onChange={(e) =>
                              handleArticleFieldChange(
                                art.id,
                                "date",
                                e.target.value,
                              )
                            }
                            placeholder="e.g. August 17, 2026"
                            required
                          />

                          <InputField
                            label="Location (optional)"
                            value={art.location || ""}
                            onChange={(e) =>
                              handleArticleFieldChange(
                                art.id,
                                "location",
                                e.target.value,
                              )
                            }
                            placeholder="e.g. Uttar Pradesh, India"
                          />

                          <InputField
                            label="Read Time (optional, e.g. 6 min read)"
                            value={art.readTime || ""}
                            onChange={(e) =>
                              handleArticleFieldChange(
                                art.id,
                                "readTime",
                                e.target.value,
                              )
                            }
                            placeholder="e.g. 6 min read"
                          />
                        </div>

                        <TextAreaField
                          label="Short Description Summary"
                          value={art.description}
                          onChange={(e) =>
                            handleArticleFieldChange(
                              art.id,
                              "description",
                              e.target.value,
                            )
                          }
                          placeholder="e.g. Overview summary of the project execution, milestones, and engineering impact..."
                          rows={2}
                          required
                        />

                        <ContentBlocksEditor
                          blocks={art.content || []}
                          onChange={(newBlocks) =>
                            handleContentBlocksChange(art.id, newBlocks)
                          }
                        />
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="flex justify-end pt-4 border-t border-gray-100">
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
