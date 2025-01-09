"use client";
import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Feedback, FeedbackStatus, FeedbackType } from "@prisma/client";
import { motion } from "framer-motion";

interface FeedbackDetailsModalProps {
  feedback: (Feedback & { user: { name: string } }) | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function FeedbackDetailsModal({
  feedback,
  open,
  onOpenChange,
}: FeedbackDetailsModalProps) {
  if (!feedback) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-gray-700 bg-gray-800 text-white sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Feedback Details
          </DialogTitle>
        </DialogHeader>

        <div className="mt-4 space-y-6">
          {/* Title Section */}
          <div>
            <h3 className="text-lg font-medium text-white">{feedback.title}</h3>
            <p className="mt-1 text-sm text-gray-400">
              By {feedback.user.name || "Anonymous"}
            </p>
          </div>

          {/* Status and Type */}
          <div className="flex flex-wrap gap-2">
            <Badge
              className={
                feedback.status === FeedbackStatus.UNDER_REVIEW
                  ? "bg-green-500/10 text-green-500"
                  : feedback.status === FeedbackStatus.PLANNED
                    ? "bg-blue-500/10 text-blue-500"
                    : "bg-gray-500/10 text-gray-500"
              }
            >
              {feedback.status}
            </Badge>
            {feedback.types.map((type) => (
              <Badge key={type} className="bg-purple-500/10 text-purple-500">
                {type}
              </Badge>
            ))}
          </div>

          {/* Description */}
          <div>
            <h4 className="mb-2 font-medium text-gray-300">Description</h4>

            <p className="whitespace-pre-wrap text-sm text-gray-400">
              {feedback.description || "No description provided"}
            </p>
          </div>

          {/* Metadata */}
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-gray-400">Created At</p>
              <p className="font-medium text-white">
                {new Date(feedback.createdAt).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Last Updated</p>
              <p className="font-medium text-white">
                {new Date(feedback.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
