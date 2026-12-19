import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MessageSquare } from "lucide-react";
import { FaYoutube } from "react-icons/fa";

interface EventRecordingAndFeedbackProps {
  youtubeUrl: string;
  feedbackUrl?: string;
  className?: string;
}

/** Watch Recording (and optional Submit Feedback) actions for a completed event. */
export function EventRecordingAndFeedback({
  youtubeUrl,
  feedbackUrl,
  className,
}: EventRecordingAndFeedbackProps) {
  return (
    <div
      className={cn(
        "p-4 rounded-xl bg-gray-50/80 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 text-left",
        className
      )}
    >
      <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
        {feedbackUrl ? "Event Recording & Feedback" : "Event Recording"}
      </h4>
      <div className={cn("grid grid-cols-1 gap-2.5", feedbackUrl && "sm:grid-cols-2")}>
        <Button
          asChild
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90 transition-all font-semibold"
        >
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2"
          >
            <FaYoutube className="h-4 w-4 flex-shrink-0" />
            <span>Watch Recording</span>
          </a>
        </Button>
        {feedbackUrl && (
          <Button
            variant="outline"
            asChild
            className="w-full border-purple-500/40 text-purple-700 dark:text-purple-300 hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-all font-semibold"
          >
            <a
              href={feedbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <MessageSquare className="h-4 w-4 flex-shrink-0" />
              <span>Submit Feedback</span>
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
