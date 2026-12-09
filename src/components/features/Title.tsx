import { Text } from "@/components/features/Text";
import { Button } from "@/components/ui/Button";
import type { DashboardTitleProps } from "@/types/Components";
import { motion } from "framer-motion";

const DashboardTitle = ({ onAddTask }: DashboardTitleProps) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="flex w-full flex-col gap-5 py-8 sm:flex-row sm:items-end sm:justify-between"
    >

      {/* Dashboard Title */}
      <div className="flex flex-col items-start gap-2">
        <Text
          variant="h1"
          size="3xl"
          weight="bold"
          className="!m-0 block leading-tight text-dashboard-title"
        >
          Dashboard
        </Text>

        <Text
          variant="body"
          size="base"
          weight="normal"
          className="block text-dashboard-muted"
        >
          Manage, search and filter all of your tasks
        </Text>
      </div>

      {/* Action Buttons */}
      <div className="flex w-full items-center gap-3 sm:w-auto sm:shrink-0">
        <Button
          type="button"
          onClick={onAddTask}
          className="h-11 flex-1 rounded-xl !border-dashboard-primary !bg-dashboard-primary px-5 text-sm font-semibold text-white hover:!bg-dashboard-primary-hover sm:flex-none"
        >
          + New task
        </Button>

      </div>
    </motion.section>
  );
};

export default DashboardTitle;
