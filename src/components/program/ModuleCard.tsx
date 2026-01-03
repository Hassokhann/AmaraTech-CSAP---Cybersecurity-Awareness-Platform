"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, FileText, Award, Play } from "lucide-react";
import Button from "@/ui/Button";

interface ModuleCardProps {
  module: {
    id: number;
    title: string;
    description: string;
    icon: any; // Icon component
    topics: string[];
    duration: string;
    quiz: string;
    certificate: boolean;
    video: string;
    stats: string;
    details: string;
    alignment: "left" | "right";
    color: string;
  };
}

export default function ModuleCard({ module }: ModuleCardProps) {
  const Icon = module.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative"
    >
      {/* Module Number */}
      <div className="absolute -top-4 -left-4 z-10">
        <div className="w-12 h-12 rounded-xl bg-deep-void border border-white/10 flex items-center justify-center">
          <span className="font-heading font-bold text-cyber-red text-xl">
            {module.id}
          </span>
        </div>
      </div>

      {/* Main Card */}
      <div
        className={`glassmorphic rounded-2xl border border-white/10 overflow-hidden ${
          module.alignment === "right" ? "md:flex-row-reverse" : ""
        } md:flex`}
      >
        {/* Text Content */}
        <div className="flex-1 p-8">
          <div className="flex items-start space-x-4 mb-6">
            <div
              className={`w-14 h-14 rounded-xl bg-${module.color}/10 flex items-center justify-center`}
            >
              <Icon className={`text-${module.color}`} size={28} />
            </div>
            <div>
              <div className="text-sm text-muted-silver/60 font-medium mb-1">
                MODULE {module.id}
              </div>
              <h3 className="font-heading font-bold text-holographic text-2xl md:text-3xl mb-2">
                {module.title}
              </h3>
              <p className="text-muted-silver/80 text-lg mb-6">
                {module.description}
              </p>
            </div>
          </div>

          {/* Topics */}
          <div className="space-y-3 mb-8">
            {module.topics.map((topic, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle
                  className="text-terminal-green mt-1 shrink-0"
                  size={18}
                />
                <span className="text-muted-silver/90 text-sm">{topic}</span>
              </div>
            ))}
          </div>

          {/* Stats Highlight */}
          <div className="bg-white/5 rounded-xl p-4 mb-8 border border-white/10">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-cyber-red" />
              <span className="text-sm font-medium text-muted-silver">
                Key Stat
              </span>
            </div>
            <p className="text-terminal-green text-sm font-medium">
              {module.stats}
            </p>
          </div>

          {/* Details */}
          <div className="space-y-4">
            <h4 className="font-semibold text-holographic text-sm">
              Module Details:
            </h4>
            <p className="text-muted-silver/70 text-sm">{module.details}</p>
          </div>
        </div>

        {/* Right Side - Visual & Metadata */}
        <div className="flex-1 p-8 border-t md:border-t-0 md:border-l border-white/10 bg-white/2">
          {/* Video Preview */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <Play className="text-cyber-red" size={20} />
              <span className="font-medium text-holographic">
                Video Preview
              </span>
            </div>
            <div className="aspect-video rounded-lg bg-linear-to-br from-charcoal to-deep-void border border-white/10 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-cyber-red/20 flex items-center justify-center mx-auto mb-4">
                  <Play className="text-cyber-red" size={24} />
                </div>
                <span className="text-sm text-muted-silver/70">
                  {module.video}
                </span>
              </div>
            </div>
          </div>

          {/* Metadata */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Clock className="text-muted-silver/60" size={20} />
                <span className="text-sm text-muted-silver">Duration</span>
              </div>
              <span className="font-medium text-holographic">
                {module.duration}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="text-muted-silver/60" size={20} />
                <span className="text-sm text-muted-silver">Quiz</span>
              </div>
              <span className="font-medium text-holographic">
                {module.quiz}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Award className="text-muted-silver/60" size={20} />
                <span className="text-sm text-muted-silver">Certificate</span>
              </div>
              <span
                className={`font-medium ${
                  module.certificate
                    ? "text-terminal-green"
                    : "text-muted-silver"
                }`}
              >
                {module.certificate ? "Yes" : "No"}
              </span>
            </div>
          </div>

          {/* Enroll Button */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <Button variant="primary" className="w-full group">
              <span className="flex items-center justify-center">
                Enroll in Module {module.id}
                <Award className="ml-3 group-hover:rotate-12 transition-transform" />
              </span>
            </Button>
            <p className="text-xs text-muted-silver/60 text-center mt-3">
              Available in all pricing plans
            </p>
          </div>
        </div>
      </div>

      {/* Divider between modules */}
      {module.id < 5 && (
        <div className="relative mt-16">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/5"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="glassmorphic px-4 py-2 rounded-full border border-white/10">
              <span className="text-xs text-muted-silver/40">NEXT MODULE</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
