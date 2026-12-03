import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const EmptySessions = () => {
  return (
    <div className="w-full bg-primary-surface/50 backdrop-blur rounded-3xl p-12 xl:py-24 text-center border border-primary-light shadow-sm flex flex-col items-center justify-center space-y-4 ">
      <h3 className="text-xl lg:text-2xl font-medium text-slate-700">
        No Meeting History yet
      </h3>
      <p className="text-sm text-primary-border max-w-md">
        Once you create or join meeting calls, your meeting sessions,
        participants, and chat logs will appear here.
      </p>
      <Link
        to={"/dashboard"}
        className="bg-primary hover:bg-primary-hover text-primary-light font-medium px-6 py-3 rounded-full text-sm transition-all inline-flex items-center gap-2 mt-2"
      >
        Start a Meeting
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default EmptySessions;
