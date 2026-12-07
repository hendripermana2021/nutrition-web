
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import {
  BookOpen,
  Check,
  FolderKanban,
  ArrowRight,
} from "lucide-react";

type ActiveTab = "overview" | "outline" | "resources";

interface TopicOverviewLayoutProps {
  activeModule: any;
  selectedTopic: string;
  selectTopic: (moduleId: string, topic: string) => void;
  setActiveTab: React.Dispatch<React.SetStateAction<ActiveTab>>;
  moduleToneClasses: Record<string, string>;
  ActiveModuleIcon: React.ElementType;
}

export function TopicOverviewLayout({
  activeModule,
  selectedTopic,
  selectTopic,
  setActiveTab,
  moduleToneClasses,
  ActiveModuleIcon,
}: TopicOverviewLayoutProps) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">

      {/* Main Topic Card */}
      <Card className="border-emerald-100 bg-emerald-50/50 ring-0">
        <CardContent className="p-5 sm:p-6">

          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <Badge
              className={moduleToneClasses[activeModule.tone]}
              variant="secondary"
            >
              {activeModule.subtitle}
            </Badge>

            <span className="text-xs text-muted-foreground">
              {String(
                activeModule.topics.indexOf(selectedTopic) + 1
              ).padStart(2, "0")}{" "}
              / {String(activeModule.topics.length).padStart(2, "0")}
            </span>
          </div>

          <div
            className={`mb-4 flex size-12 items-center justify-center rounded-xl ${
              moduleToneClasses[activeModule.tone]
            }`}
          >
            <ActiveModuleIcon size={22} />
          </div>

          <p className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground">
            CURRENT TOPIC
          </p>

          <h3 className="mt-2 font-heading text-2xl font-normal text-emerald-950">
            {selectedTopic}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {activeModule.description}
          </p>

          {activeModule.id === "thesis" && (
            <div className="mt-5 flex items-center gap-3 rounded-lg border border-emerald-100 bg-white p-3">
              <FolderKanban className="size-5 text-emerald-800" />
              <span>
                <strong className="block text-sm">
                  Primary thesis workspace
                </strong>
                <small className="text-xs text-muted-foreground">
                  Personal space for your main research project.
                </small>
              </span>
            </div>
          )}

          <div className="mt-5 flex items-start gap-2 rounded-lg border bg-white/80 p-3 text-xs leading-relaxed text-muted-foreground">
            <BookOpen className="mt-0.5 size-4 shrink-0 text-emerald-800" />
            <span>
              Lesson notes, references, and supporting materials for this
              topic can be added here.
            </span>
          </div>

        </CardContent>
      </Card>

      {/* Module Topics */}
      <Card className="ring-0">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm">Module topics</CardTitle>
          <span className="text-xs text-muted-foreground">
            {activeModule.topics.length} topics
          </span>
        </CardHeader>

        <CardContent className="space-y-1">
          {activeModule.topics.slice(0, 5).map((topic: string, index: number) => (
            <button
              className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm transition-colors ${
                topic === selectedTopic
                  ? "bg-emerald-50 font-medium text-emerald-900"
                  : "text-muted-foreground hover:bg-muted"
              }`}
              key={topic}
              onClick={() => selectTopic(activeModule.id, topic)}
            >
              <span className="font-mono text-[10px] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0 flex-1">{topic}</span>

              {topic === selectedTopic && (
                <Check className="size-4 text-emerald-700" />
              )}
            </button>
          ))}

          {activeModule.topics.length > 5 && (
            <Button
              className="mt-2 w-full"
              onClick={() => setActiveTab("outline")}
              variant="ghost"
            >
              View all topics <ArrowRight />
            </Button>
          )}
        </CardContent>
      </Card>

    </div>
  );
}
