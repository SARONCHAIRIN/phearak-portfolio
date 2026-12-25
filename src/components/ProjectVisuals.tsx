import {Database, Monitor, Pencil, Plus, Smartphone, Trash2, Users} from 'lucide-react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectVisualProps {
  projectId: ProjectItem['id'];
}

export function ProjectVisual({projectId}: ProjectVisualProps) {
  if (projectId === 'crud-system') {
    return (
      <div
        aria-hidden="true"
        className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#190B33] via-[#5B21B6] to-[#FB8159] p-5 sm:p-6"
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/20 bg-white shadow-2xl shadow-[#05030B]/55 dark:bg-[#100A1F]">
          {/* Browser chrome */}
          <div className="flex items-center justify-between border-b border-[#6D28D9]/12 bg-[#FAF8FF] px-3.5 py-2 dark:border-white/10 dark:bg-[#0B0617]">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FB8159]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C4A1FF]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/30 dark:bg-white/20" />
            </div>
            <div className="rounded-md bg-white px-3 py-0.5 text-[10px] font-medium text-[#6B5B91] ring-1 ring-[#6D28D9]/15 dark:bg-[#160F29] dark:text-[#C5B8DF] dark:ring-white/12">
              crud-system / products
            </div>
            <Database className="h-3.5 w-3.5 text-[#9B5DE5] dark:text-[#F5A07A]" />
          </div>

          {/* App toolbar */}
          <div className="flex items-center justify-between border-b border-[#6D28D9]/10 px-3.5 py-2.5 dark:border-white/10">
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="border-b-2 border-[#FB8159] pb-0.5 text-[#2E1065] dark:text-white">
                Products
              </span>
              <span className="inline-flex items-center gap-1 pb-0.5 text-[#7C6CA0] dark:text-[#9C8DBA]">
                <Users className="h-3 w-3" />
                Users
              </span>
            </div>
            <span className="theme-gradient-bg inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold text-[#190B2F] dark:text-white">
              <Plus className="h-2.5 w-2.5" />
              Add New
            </span>
          </div>

          {/* Table rows */}
          <div className="flex-1 overflow-hidden px-3.5 py-2">
            <div className="grid grid-cols-12 border-b border-[#6D28D9]/10 pb-1.5 text-[10px] font-semibold text-[#7C6CA0] dark:border-white/10 dark:text-[#9C8DBA]">
              <span className="col-span-2">ID</span>
              <span className="col-span-5">Product Name</span>
              <span className="col-span-3">Category</span>
              <span className="col-span-2 text-right">Action</span>
            </div>

            <div className="divide-y divide-[#6D28D9]/8 dark:divide-white/8">
              {[
                {id: '01', name: 'Wireless Keyboard', cat: 'Accessory'},
                {id: '02', name: 'Optical Mouse', cat: 'Accessory'},
                {id: '03', name: 'USB-C Hub', cat: 'Hardware'},
                {id: '04', name: 'Laptop Stand', cat: 'Desk'},
              ].map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-12 items-center py-2 text-[10.5px] text-[#2A1E47] dark:text-[#EFE9FF]"
                >
                  <span className="col-span-2 font-medium text-[#7C6CA0] tabular-nums dark:text-[#9C8DBA]">
                    {row.id}
                  </span>
                  <span className="col-span-5 truncate pr-2 font-medium">{row.name}</span>
                  <span className="col-span-3 truncate text-[#6B5B91] dark:text-[#B4A5D1]">
                    {row.cat}
                  </span>
                  <span className="col-span-2 flex items-center justify-end gap-1.5">
                    <Pencil className="h-3 w-3 text-[#C4A1FF]" />
                    <Trash2 className="h-3 w-3 text-[#FB8159]/80" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FB8159] via-[#9B5DE5] to-[#130929] p-5 sm:p-6"
    >
      {/* Desktop wireframe */}
      <div className="relative flex h-[88%] w-[88%] -translate-x-3 flex-col overflow-hidden rounded-xl border border-white/25 bg-white shadow-2xl shadow-[#05030B]/55 dark:bg-[#100A1F]">
        <div className="flex items-center justify-between border-b border-[#6D28D9]/12 bg-[#FAF8FF] px-3 py-1.5 dark:border-white/10 dark:bg-[#0B0617]">
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#FB8159]/80" />
            <span className="h-2 w-2 rounded-full bg-[#C4A1FF]/80" />
            <span className="h-2 w-2 rounded-full bg-white/30 dark:bg-white/20" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#6B5B91] dark:text-[#C5B8DF]">
            <Monitor className="h-3 w-3 text-[#9B5DE5] dark:text-[#C4A1FF]" />
            Desktop
          </span>
        </div>

        {/* Simulated navbar */}
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="theme-gradient-bg h-2.5 w-14 rounded-full" />
          <div className="flex gap-2">
            <span className="h-1.5 w-6 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
            <span className="h-1.5 w-6 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
            <span className="h-1.5 w-6 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
          </div>
        </div>

        {/* Simulated hero block */}
        <div className="mx-4 rounded-lg border border-[#9B5DE5]/20 bg-[#9B5DE5]/10 p-3 dark:border-white/10 dark:bg-white/5">
          <div className="grid grid-cols-12 items-center gap-3">
            <div className="col-span-7 space-y-1.5">
              <div className="h-2.5 w-4/5 rounded-sm bg-[#2E1065] dark:bg-white" />
              <div className="h-1.5 w-full rounded-sm bg-[#6B5B91]/45 dark:bg-white/30" />
              <div className="h-1.5 w-2/3 rounded-sm bg-[#6B5B91]/35 dark:bg-white/20" />
              <div className="pt-1">
                <span className="theme-gradient-bg inline-block h-3.5 w-14 rounded-full" />
              </div>
            </div>
            <div className="col-span-5 h-16 rounded-md bg-gradient-to-br from-[#C4A1FF]/60 via-[#9B5DE5]/50 to-[#FB8159]/65" />
          </div>
        </div>

        {/* Simulated 3-col grid */}
        <div className="mx-4 mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-md border border-[#6D28D9]/15 p-2 dark:border-white/12">
            <div className="h-1.5 w-8 rounded-sm bg-[#FB8159]" />
            <div className="mt-1.5 h-1.5 w-full rounded-sm bg-[#9B5DE5]/25 dark:bg-white/15" />
          </div>
          <div className="rounded-md border border-[#6D28D9]/15 p-2 dark:border-white/12">
            <div className="h-1.5 w-8 rounded-sm bg-[#C4A1FF]" />
            <div className="mt-1.5 h-1.5 w-full rounded-sm bg-[#9B5DE5]/25 dark:bg-white/15" />
          </div>
          <div className="rounded-md border border-[#6D28D9]/15 p-2 dark:border-white/12">
            <div className="h-1.5 w-8 rounded-sm bg-[#FB8159]" />
            <div className="mt-1.5 h-1.5 w-full rounded-sm bg-[#9B5DE5]/25 dark:bg-white/15" />
          </div>
        </div>
      </div>

      {/* Overlapping Mobile wireframe */}
      <div className="absolute right-4 bottom-3 flex h-[74%] w-[26%] min-w-[82px] flex-col overflow-hidden rounded-xl border-2 border-[#C4A1FF]/70 bg-white shadow-2xl shadow-[#05030B]/65 dark:bg-[#100A1F]">
        <div className="flex items-center justify-center gap-1 border-b border-[#6D28D9]/12 bg-[#FAF8FF] py-1 dark:border-white/10 dark:bg-[#0B0617]">
          <Smartphone className="h-2.5 w-2.5 text-[#FB8159]" />
          <span className="text-[9px] font-medium text-[#6B5B91] dark:text-[#C5B8DF]">Mobile</span>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-2">
          <div className="flex items-center justify-between">
            <span className="theme-gradient-bg h-2 w-8 rounded-full" />
            <div className="space-y-0.5">
              <span className="block h-0.5 w-3 bg-[#6B5B91] dark:bg-white/50" />
              <span className="block h-0.5 w-3 bg-[#6B5B91] dark:bg-white/50" />
            </div>
          </div>
          <div className="h-11 rounded-md bg-gradient-to-br from-[#C4A1FF]/55 to-[#FB8159]/60" />
          <div className="h-1.5 w-4/5 rounded-sm bg-[#2E1065]/80 dark:bg-white/85" />
          <div className="h-1.5 w-full rounded-sm bg-[#9B5DE5]/30 dark:bg-white/20" />
          <div className="theme-gradient-bg h-4 w-full rounded-full" />
          <div className="mt-auto rounded border border-[#6D28D9]/15 p-1.5 dark:border-white/12">
            <div className="h-1.5 w-2/3 rounded-sm bg-[#9B5DE5]/30 dark:bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}
