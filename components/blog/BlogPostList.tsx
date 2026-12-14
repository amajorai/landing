"use client";

import { format } from "date-fns";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { BlogPostHoverCard } from "@/components/blog/BlogPostHoverCard";
import { PostTags } from "@/components/blog/PostTags";
import { FadeIn } from "@/components/ui/fade-in";
import { Frame } from "@/components/ui/frame";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import type { BlogPost } from "@/lib/content";
import { getTagColorClass } from "@/lib/tag-colors";
import { cn } from "@/lib/utils";

interface BlogPostListProps {
  posts: BlogPost[];
}

export function BlogPostList({ posts }: BlogPostListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const searchDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The last search this list wrote to the address. When the address changes
  // any other way (Back, Forward, a link), the box follows the address, so the
  // box and the list always match the URL.
  const writtenQueryRef = useRef(urlQuery);

  useEffect(() => {
    if (urlQuery === writtenQueryRef.current) {
      return;
    }
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    writtenQueryRef.current = urlQuery;
    setSearchQuery(urlQuery);
  }, [urlQuery]);

  const filterRowRef = useRef<HTMLDivElement>(null);

  // All unique tags sorted alphabetically
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        tags.add(tag);
      }
    }
    return [...tags].sort((a, b) => a.localeCompare(b));
  }, [posts]);

  // Selected tags come from the URL. A tag that no post carries is ignored, so
  // an old link cannot leave the list empty with no filter shown as on.
  const selectedTags = useMemo(() => {
    const tags = searchParams.get("tags");
    return tags ? tags.split(",").filter((tag) => allTags.includes(tag)) : [];
  }, [searchParams, allTags]);

  // After Back, Forward or a reload, bring the first active filter into view
  // inside the row. Only the row scrolls, never the page.
  const firstSelectedTag = selectedTags[0];
  useEffect(() => {
    const row = filterRowRef.current;
    if (!(row && firstSelectedTag)) {
      return;
    }
    const chip = row.querySelector<HTMLElement>(
      `[data-filter="${CSS.escape(firstSelectedTag)}"]`
    );
    if (!chip) {
      return;
    }
    const left =
      chip.getBoundingClientRect().left -
      row.getBoundingClientRect().left +
      row.scrollLeft;
    const right = left + chip.offsetWidth;
    if (left < row.scrollLeft || right > row.scrollLeft + row.clientWidth) {
      row.scrollLeft = Math.max(0, left - 8);
    }
  }, [firstSelectedTag]);

  // Tag name -> notion color
  const tagColors = useMemo(() => {
    const colorMap: Record<string, string> = {};
    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        if (post.tagColors?.[tag] && !colorMap[tag]) {
          colorMap[tag] = post.tagColors[tag];
        }
      }
    }
    return colorMap;
  }, [posts]);

  // Posts that match the search box
  const searchedPosts = useMemo(() => {
    return posts.filter((post) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = post.title.toLowerCase().includes(query);
        const matchesDescription = post.description
          .toLowerCase()
          .includes(query);
        const matchesTags = post.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );
        const matchesAuthor = post.authors?.some((a) =>
          a.name.toLowerCase().includes(query)
        );
        return (
          matchesTitle || matchesDescription || matchesTags || matchesAuthor
        );
      }

      return true;
    });
  }, [posts, searchQuery]);

  // Posts that match the search box and the selected tags
  const filteredPosts = useMemo(() => {
    if (selectedTags.length === 0) {
      return searchedPosts;
    }
    return searchedPosts.filter((post) =>
      selectedTags.some((tag) => post.tags.includes(tag))
    );
  }, [searchedPosts, selectedTags]);

  // A filter is shown only while it leads to at least one post. One that is
  // on stays, so it can be switched off.
  const visibleTags = useMemo(() => {
    return allTags.filter(
      (tag) =>
        selectedTags.includes(tag) ||
        searchedPosts.some((post) => post.tags.includes(tag))
    );
  }, [allTags, selectedTags, searchedPosts]);

  // Group filtered posts by month
  const groupedPosts = useMemo(() => {
    const groups: { label: string; posts: BlogPost[] }[] = [];
    for (const post of filteredPosts) {
      const label = post.date
        ? format(new Date(post.date), "MMM yyyy")
        : "Unknown";
      const existing = groups.find((g) => g.label === label);
      if (existing) {
        existing.posts.push(post);
      } else {
        groups.push({ label, posts: [post] });
      }
    }
    return groups;
  }, [filteredPosts]);

  // Toggle tag selection
  const toggleTag = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];

    // Read the live address: a search still waiting to be written must not
    // drop the tags, and a tag tap must not drop that search.
    const params = new URLSearchParams(window.location.search);
    if (searchQuery.trim()) {
      params.set("q", searchQuery);
    } else {
      params.delete("q");
    }
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    writtenQueryRef.current = params.get("q") ?? "";
    if (newTags.length > 0) {
      params.set("tags", newTags.join(","));
    } else {
      params.delete("tags");
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  // Drop the search and every tag in one history entry.
  const clearFilters = () => {
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    const params = new URLSearchParams(window.location.search);
    params.delete("q");
    params.delete("tags");
    writtenQueryRef.current = "";
    setSearchQuery("");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  // Keep the search in the URL (debounced). It replaces the entry rather than
  // adding one per pause in typing, so Back leaves the search in one step.
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (searchDebounceRef.current) {
      clearTimeout(searchDebounceRef.current);
    }
    searchDebounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (value.trim()) {
        params.set("q", value);
      } else {
        params.delete("q");
      }
      writtenQueryRef.current = params.get("q") ?? "";
      router.replace(`?${params.toString()}`, { scroll: false });
    }, 300);
  };

  return (
    <div className="space-y-6">
      {/* Search and tag filters share one frame: one row, two on phones. */}
      <FadeIn delay={0}>
        <Frame className="p-0 transition-shadow has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/30 sm:flex-row sm:items-center">
          <Input
            className="h-12 shrink-0 rounded-none border-0 bg-transparent px-4 shadow-none focus-visible:ring-0 sm:flex-1"
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search"
            value={searchQuery}
          />
          {visibleTags.length > 0 && (
            <div
              aria-label="Filter by tag"
              className="scroll-fade-effect-x flex h-12 shrink-0 items-center gap-1 overflow-x-auto overscroll-x-contain border-border border-t border-dashed px-2 [scrollbar-width:none] sm:max-w-[60%] sm:border-t-0 [&::-webkit-scrollbar]:hidden"
              data-slot="blog-filters"
              ref={filterRowRef}
              role="group"
            >
              {visibleTags.map((tag) => (
                <Toggle
                  aria-label={`Filter by ${tag}`}
                  className="h-8 shrink-0 gap-1.5 px-3 text-xs"
                  data-filter={tag}
                  key={tag}
                  onPressedChange={() => toggleTag(tag)}
                  pressed={selectedTags.includes(tag)}
                  size="sm"
                  variant="default"
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      getTagColorClass(tag, tagColors[tag])
                    )}
                  />
                  <span className="capitalize">{tag}</span>
                </Toggle>
              ))}
            </div>
          )}
        </Frame>
      </FadeIn>

      {/* Posts List */}
      {groupedPosts.length === 0 ? (
        <p className="text-muted-foreground text-sm">
          No posts found.
          {(searchQuery.trim() || selectedTags.length > 0) && (
            <>
              {" "}
              <button
                className="text-foreground underline underline-offset-4 hover:no-underline"
                onClick={clearFilters}
                type="button"
              >
                Clear filters
              </button>
            </>
          )}
        </p>
      ) : (
        <div className="space-y-6 text-sm leading-relaxed">
          {groupedPosts.map((group, groupIndex) => (
            <FadeIn delay={0.2 + groupIndex * 0.1} key={group.label}>
              <div>
                <p className="mb-2 font-medium text-muted-foreground">
                  {group.label}
                </p>
                <div className="grid gap-1 space-y-1">
                  {group.posts.map((post) => (
                    <article
                      className="group relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
                      key={post.slug}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        {post.date && (
                          <time
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border font-medium text-xs tabular-nums"
                            dateTime={post.date}
                          >
                            {format(new Date(post.date), "d")}
                          </time>
                        )}
                        <BlogPostHoverCard slug={post.slug}>
                          <Link
                            className="font-medium text-foreground hover:underline"
                            href={`/blog/${post.slug}`}
                          >
                            {post.title}
                          </Link>
                        </BlogPostHoverCard>
                        <PostTags tagColors={post.tagColors} tags={post.tags} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      )}
    </div>
  );
}
