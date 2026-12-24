"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import ReadingMaterial from "./reading-material";
import BuildSentenceMaterial from "./build-sentence-material";
import AdditionalWritingLessonMaterial from "./additional-writing-lessons";
import EssayRevisionMaterial from "./essay-revision-lessons";
import EmailQuestionMaterial, { emailLevelNames, emailQuestions } from "./email-questions";
import { OpenEndedStudentModels, OpenEndedTeacherClues } from "./open-ended-writing-material";

type Catalog = "Literature" | "TOEFL" | "SAT";
type Level = "Basic" | "Intermediate" | "Upper Intermediate" | "Advanced";

type Resource = {
  catalog: Catalog;
  subcategory: string;
  title: string;
  detail: string;
  meta: string;
  level?: Level;
  contentKey?: string;
  accent: string;
};

const subcategories: Record<Catalog, string[]> = {
  Literature: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
  TOEFL: ["All", "Vocabulary", "Discussion Writing", "Email Writing", "Speaking", "Teacher Materials"],
  SAT: ["All", "Writing & Grammar", "Reading", "Teacher Materials"],
};

const resources: Resource[] = [
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 7 Vocabulary", detail: "Ten higher-level words connected to Chapter 7: The Westing Game", meta: "Study material", contentKey: "Ch7 Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 7 Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Ch7 Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 7 Quiz", detail: "Five-choice comprehension and literature questions about the will and paired heirs", meta: "10 questions", contentKey: "Ch7 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 7 Short Answer", detail: "Numbered literal and inferential questions answered with Chapter 7 evidence", meta: "3 questions", contentKey: "Ch7 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 7 Essay", detail: "Numbered literary and discussion prompts about competition, identity, and clues", meta: "7 prompts", contentKey: "Ch7 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Chapter 7 Teacher Materials", detail: "Chapter 7 answer keys, sample answers, explanations, and teaching notes", meta: "Teacher only", contentKey: "Ch7 Teacher Materials", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Vocabulary List", detail: "Ten advanced Chapter 8 words with English definitions and Korean meanings", meta: "Study material", contentKey: "Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Quiz", detail: "Five-choice comprehension and literature questions for each chapter", meta: "10 questions", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Short Answer", detail: "Literal and inferential questions answered with details from Chapter 8", meta: "3 questions", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Essay", detail: "Literary and discussion prompts about Chapter 8 characters, themes, and evidence", meta: "7 prompts", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Teacher Materials", detail: "Chapter 8 answer keys, explanations, model answers, and teaching notes", meta: "Teacher only", accent: "purple" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 9 Vocabulary", detail: "Ten higher-level words connected to Chapter 9: Lost and Found", meta: "Study material", contentKey: "Ch9 Vocabulary List", accent: "coral" },
  { catalog: "Literature", subcategory: "Vocabulary", title: "The Westing Game · Chapter 9 Vocabulary Test", detail: "Meaning questions, original sentences, and a vocabulary-related short answer", meta: "Student test", contentKey: "Ch9 Vocabulary Test", accent: "blue" },
  { catalog: "Literature", subcategory: "Quiz", title: "The Westing Game · Chapter 9 Quiz", detail: "Five-choice comprehension and literature questions for Lost and Found", meta: "10 questions", contentKey: "Ch9 Quiz", accent: "blue" },
  { catalog: "Literature", subcategory: "Short Answer", title: "The Westing Game · Chapter 9 Short Answer", detail: "Literal and inferential questions answered with evidence from Chapter 9", meta: "3 questions", contentKey: "Ch9 Short Answer", accent: "gold" },
  { catalog: "Literature", subcategory: "Essay", title: "The Westing Game · Chapter 9 Essay", detail: "Literary and discussion prompts about secrecy, manipulation, and trust", meta: "7 prompts", contentKey: "Ch9 Essay", accent: "green" },
  { catalog: "Literature", subcategory: "Teacher Materials", title: "The Westing Game · Chapter 9 Teacher Materials", detail: "Chapter 9 answer keys, sample answers, explanations, and teaching notes", meta: "Teacher only", contentKey: "Ch9 Teacher Materials", accent: "purple" },

  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Basic", detail: "Essential academic words with simple definitions and Korean meanings", meta: "20 words", level: "Basic", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Intermediate", detail: "Academic words with definitions, Korean meanings, and guided practice", meta: "25 words", level: "Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Vocabulary · Upper Intermediate", detail: "Higher-level academic vocabulary with context and usage practice", meta: "25 words", level: "Upper Intermediate", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 1 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 1", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 2 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 2 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 2", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 3 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 3 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 3", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 4 · List, Questions & Answers", detail: "Thirty advanced words and the complete Day 4 practice set from Google Docs", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 4", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 5 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 5", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 6 · List, Questions & Answers", detail: "Thirty advanced words, a complete student question sheet, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 6", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 7 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 7", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 8 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 8", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 9 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 9", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 10 · List, Questions & Answers", detail: "Thirty advanced words, five common phrases, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 10", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "TOEFL Day 11 · List, Questions & Answers", detail: "Thirty advanced words and phrases, five useful combinations, a two-page student test, and a teacher answer key", meta: "Vocabulary list + test + answers", level: "Advanced", contentKey: "TOEFL Day 11", accent: "navy" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 1–3", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 1-3", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 4–6", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 4-6", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Vocabulary", title: "Advanced Review Test · Days 7–10", detail: "Cumulative review with Korean meanings, English spelling, and ten sentence blanks using a fifteen-word bank", meta: "Review test + answer key", level: "Advanced", contentKey: "TOEFL Review Days 7-10", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Basic", detail: "Short personal questions with sentence frames and simple model answers", meta: "Guided practice", level: "Basic", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 1 – Environment", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Environment Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 2 – Learning Languages", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Learning Languages Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 3 – Technology", detail: "Student questions and the complete teacher’s source together on one page", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Technology Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 4 – Multiculturalism", detail: "Two interview questions with student planning space and complete teacher clues", meta: "Student questions + teacher’s source", level: "Intermediate", contentKey: "TOEFL Speaking Multiculturalism Combined", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Lesson 5 – Preference Questions", detail: "Environment and technology preference questions together, with student clues and useful endings", meta: "Two questions · one student page", level: "Intermediate", contentKey: "TOEFL Speaking Preference Questions", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Upper Intermediate", detail: "Developed responses with examples and smooth transitions", meta: "Timed practice", level: "Upper Intermediate", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking Upper Intermediate · Lesson 1 – Abstract Questions", detail: "A complete Question 3 response template, example answer, and separate teacher clues about dress codes and clothing freedom", meta: "Student page + teacher’s resource", level: "Upper Intermediate", contentKey: "TOEFL Speaking Upper Intermediate Abstract Lesson 1", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Speaking", title: "TOEFL Speaking · Advanced", detail: "Nuanced responses with precise language and flexible structure", meta: "Advanced practice", level: "Advanced", accent: "gold" },
  { catalog: "TOEFL", subcategory: "Build a Sentence", title: "Build a Sentence 1", detail: "Ten original sentence-ordering questions for 2026-format practice, with separate student sheets and a teacher answer key", meta: "10 questions · A4 student + teacher", level: "Intermediate", contentKey: "TOEFL Build a Sentence 1", accent: "blue" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Basic", detail: "Simple opinion paragraphs with sentence frames and guided organization", meta: "Guided writing", level: "Basic", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Agreement 1", detail: "Basic agreement practice using Topics 1–10 from Discussion and Practice, with a student structure and teacher sample essays", meta: "Student practice + teacher samples", level: "Basic", contentKey: "TOEFL Writing Agreement 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Intermediate", detail: "Clear positions with reasons, examples, and academic transitions", meta: "Paragraph practice", level: "Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Incorporating – Class Note", detail: "A Tab 9 class note on connecting agreement, counterargument, evaluation, and practical solutions", meta: "Concept + process + models", level: "Intermediate", contentKey: "TOEFL Writing Incorporating", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "template", detail: "Six basic Academic Discussion templates, including a hook opening", meta: "6 basic templates", level: "Intermediate", contentKey: "TOEFL Writing Basic Templates", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 1 (Template 1) — Work from Home", detail: "An intermediate Academic Discussion task with Template 1, separate student and teacher pages, idea clues, and a model response", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 2 (Template 1) — Free Public Transportation", detail: "An intermediate Academic Discussion task about free buses and trains, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 2", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 3 (Template 1) — Improving the Education System", detail: "An intermediate Academic Discussion task comparing teacher training and hiring more teachers, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 3", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 4 (Template 1) — Regulating Social Media", detail: "An intermediate Academic Discussion task about freedom of speech and government regulation of social media, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 4", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 5 (Template 1) — Congestion Fees", detail: "An intermediate Academic Discussion task about charging congestion fees to reduce traffic, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 5", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 6 (Template 1) — Online Anonymity", detail: "An intermediate Academic Discussion task about anonymity, social progress, and online harassment, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 6", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 7 (Template 1) — Sugar Tax", detail: "An intermediate Academic Discussion task about taxing high-sugar foods and drinks, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 7", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 8 (Template 1) — Environmental Hope", detail: "An intermediate Academic Discussion task about whether environmental progress is still possible, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 8", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 9 (Template 1) — Competition in Professional Sports", detail: "An intermediate Academic Discussion task about whether intense competition develops professional sports or undermines sportsmanship, with Template 1, a student sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 9", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 10 (Template 1) — Alcohol Advertising", detail: "An intermediate Academic Discussion task about whether alcohol advertising should be prohibited, with Template 1, a model essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 10", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 11 (Template 1) — Globalization and Culture", detail: "An intermediate Academic Discussion task about whether globalization weakens or preserves cultural uniqueness, with Template 1, a model essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 11", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 12 (Template 1) — Flexible vs. Fixed Work Schedules", detail: "An intermediate Academic Discussion task about which work schedule improves productivity, with a personal-experience template, a model essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 12", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 13 (Template 1) — Social Media and Relationships", detail: "Academic Discussion practice about whether social media connects people or contributes to loneliness, with three opening choices and teacher idea clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 13", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 14 (Template 1) — Data Analytics and Privacy", detail: "Academic Discussion practice about the benefits of data analytics and concerns about privacy and surveillance, with three opening choices and teacher idea clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 14", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 15 (Template 1) — Sweatshop Labor and Ethical Standards", detail: "Academic Discussion practice about employment opportunities and fair treatment of workers, with three opening choices, a counterargument sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 15", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 16 (Template 1) — Job Rotation and Productivity", detail: "Academic Discussion practice about whether job rotation improves efficiency, with three opening choices, a counterargument sample essay, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 16", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 17 (Template 1) — Cancel Culture and Free Expression", detail: "Academic Discussion practice about accountability, discrimination, and censorship, with three opening choices, counterargument model essays, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 17", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 18 (Template 1) — The Future of Rural Communities", detail: "Academic Discussion practice about rural depopulation, with three opening choices, Choice 1 model essays, and teacher clues", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 18", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 19 (Template 1) — Effective Teaching Methods", detail: "Questioning, problem-solving, and experiments; Choice 1 model essay and teacher guidance", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 19", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 20 (Templates 1, 2, 5 & 6) — A Nomadic Lifestyle", detail: "Four student model essays with template expressions in bold, plus teacher guidance on the disadvantages of a nomadic lifestyle", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Incorporating Lesson 20", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 21 (Templates 1, 2 & 6) — Longevity", detail: "Three student models with template expressions in bold, six teacher clue options, and the original sample essays", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Template 2 Lesson 21", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 22 (Template 2) — The Future of Transportation", detail: "Electric and fossil-fuel vehicles: acknowledgment, evidence, and a counterargument about costs", meta: "Student page + teacher page", level: "Intermediate", contentKey: "TOEFL Writing Template 2 Lesson 22", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Upper Intermediate", detail: "Developed academic discussion responses with logical support", meta: "Timed response", level: "Upper Intermediate", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 23 – University Spending", detail: "A student page, a separate original sample-essay page, and a teacher page with clues and useful expressions", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing University Spending", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 24 – Economic Growth vs. the Environment", detail: "Student and teacher pages with one selected model essay", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing Lesson 24", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 25 (Templates 1, 2 & 6) — City Spending", detail: "Three student models with template expressions in bold, six teacher clue options, and the original model essay", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing Lesson 25", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 26 – Artificial Intelligence", detail: "Student and teacher pages with one selected model essay", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing Lesson 26", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 27 – Grading Students", detail: "Student and teacher pages with one selected model essay", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing Lesson 27", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 28 (Templates 1, 2 & 6) — Online Classes", detail: "Three student models with template expressions in bold, six teacher clue options, and the original model essay", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing Lesson 28", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Lesson 29 – Animals in Zoos", detail: "A student page, a separate sample-essay page, and a teacher page with clues, useful expressions, and the original Tab 7 essays", meta: "Student + samples + teacher", level: "Advanced", contentKey: "TOEFL Writing Animals in Zoos", accent: "green" },
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 30 – Reviving Extinct Species", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 30", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 31 – Social Media", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 31", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 32 – Targeted Advertising", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 32", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 33 – Handwritten and Oral Exams", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 33", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 34 – Labeling AI-Generated Content", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 34", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 35 – A Minimum Age for Social Media", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 35", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 36 – AI Shopping Agents", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 36", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 37 – Robotaxis", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 37", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 38 – Smart Glasses in Public Places", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 38", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 39 – Switching to Dumbphones", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 39", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 40 – AI Companions", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 40", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 41 – AI and University Education", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 41", "accent": "green"},
  {"catalog": "TOEFL", "subcategory": "Discussion Writing", "title": "Lesson 42 – Household Robots", "detail": "Student and teacher pages with all original model essays", "meta": "Student + samples + teacher", "level": "Advanced", "contentKey": "TOEFL Writing Lesson 42", "accent": "green"},
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Revision Lesson 1 – Work Schedules", detail: "A real student response with weak transitions and a reason that repeats the opinion; students revise it", meta: "Student page + answer key", level: "Intermediate", contentKey: "TOEFL Writing Revision Lesson 1", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Revision Lesson 2 – Teaching Methods", detail: "A real student response with weak transitions and a reason that repeats the opinion; students revise it", meta: "Student page + answer key", level: "Intermediate", contentKey: "TOEFL Writing Revision Lesson 2", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "Revision Lesson 3 – Animals in Zoos", detail: "A real student response with weak transitions and a reason that repeats the opinion; students revise it", meta: "Student page + answer key", level: "Intermediate", contentKey: "TOEFL Writing Revision Lesson 3", accent: "green" },
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "School Security", detail: "Police on school campuses: original discussion, a practice model, and teacher clues", meta: "Student page + teacher page", level: "Advanced", contentKey: "TOEFL Writing School Security", accent: "green" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 1 – Volunteer Club Invitation", detail: "A seven-minute email task with a step-by-step writing form, useful expressions, and Level 1 and Level 2 sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 2 – Fitness Center Complaint", detail: "A formal complaint-and-request email task with a writing form, structure guide, formal language, and a model answer", meta: "Student page + teacher resources", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 2", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 3 – Language School Recommendation", detail: "A semi-formal recommendation email task with a model answer, structure guide, natural language, self-evaluation, and teacher resources", meta: "Student page + teacher resources", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 3", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "TOEFL Email Writing · Lesson 4 – Noisy Neighbors", detail: "A formal complaint email about repeated late-night noise, with a model answer, structure guide, useful language, and teacher clues", meta: "Student page + teacher resources", level: "Intermediate", contentKey: "TOEFL Email Writing Lesson 4", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Formal Email Writing – Lesson 1: Scholarship Information Request", detail: "An advanced formal-request email lesson with a scholarship task, model answer, structure guide, professional language, and teacher resources", meta: "Student page + teacher resources", level: "Advanced", contentKey: "TOEFL Formal Email Writing Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 1", detail: "A trip-recommendation email task with a student writing form, travel clues, and two sample emails", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 1", accent: "coral" },
  { catalog: "TOEFL", subcategory: "Email Writing", title: "Recommendation – Lesson 2", detail: "A restaurant-recommendation email task with a student writing form, useful clues, and Level 2 and Level 3 samples", meta: "Prompt + writing form + samples", level: "Intermediate", contentKey: "TOEFL Recommendation Lesson 2", accent: "coral" },
  ...emailQuestions.map((item): Resource => ({ catalog: "TOEFL", subcategory: "Email Writing", title: `Question ${item.number} (${emailLevelNames[item.level]}) – ${item.title}`, detail: item.situation, meta: "Student page + teacher clues", level: "Intermediate", contentKey: `TOEFL Email Question ${item.number}`, accent: "coral" })),
  { catalog: "TOEFL", subcategory: "Discussion Writing", title: "TOEFL Discussion Writing · Advanced", detail: "Nuanced arguments with precise vocabulary and sophisticated support", meta: "Advanced response", level: "Advanced", accent: "green" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Basic", detail: "Basic-level answer keys, model responses, lesson notes, and teaching tips", meta: "Teacher only", level: "Basic", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Intermediate", detail: "Intermediate answer keys, model responses, scoring notes, and lesson plans", meta: "Teacher only", level: "Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Upper Intermediate", detail: "Upper-intermediate answer keys, models, scoring notes, and class plans", meta: "Teacher only", level: "Upper Intermediate", accent: "purple" },
  { catalog: "TOEFL", subcategory: "Teacher Materials", title: "TOEFL Teacher Materials · Advanced", detail: "Advanced model responses, detailed explanations, rubrics, and lesson plans", meta: "Teacher only", level: "Advanced", accent: "purple" },

  { catalog: "SAT", subcategory: "Writing & Grammar", title: "SAT · Writing & Grammar", detail: "Practice with sentence boundaries, transitions, usage, and rhetorical skills", meta: "Practice set", accent: "coral" },
  { catalog: "SAT", subcategory: "Reading", title: "SAT · Reading", detail: "Short passages with comprehension, evidence, inference, and vocabulary questions", meta: "Reading set", accent: "blue" },
  { catalog: "SAT", subcategory: "Teacher Materials", title: "SAT · Teacher Materials", detail: "Answer keys, explanations, lesson notes, and printable materials", meta: "Teacher only", accent: "purple" },
];

const agreementLessonTopics = [
  {
    topic: "Should AI Be Allowed in Schools?",
    name: "Sarah",
    opinion: "I think AI should be allowed in schools because it can provide immediate feedback to students. For example, students can quickly identify and correct their mistakes while studying. As a result, they can improve more efficiently.",
    sample: "I agree with Sarah’s idea because AI can provide immediate feedback to students. To be specific, students can see and correct their mistakes while they are studying. For example, a student who has trouble with grammar can use AI to find an error and learn the correct form. As a result, students can improve more efficiently.",
  },
  {
    topic: "Should Students Receive Grades?",
    name: "Michael",
    opinion: "I believe students should receive grades because they help students understand their progress. For example, a low grade can show students which subjects need more attention. As a result, students can set goals and improve.",
    sample: "I agree with Michael’s idea because grades help students understand their progress. To explain, grades can show students which subjects they need to study more. For example, a low math grade may encourage a student to review difficult concepts or ask the teacher for help. For this reason, grades can help students set goals and improve.",
  },
  {
    topic: "Should Remote Work Continue?",
    name: "Emma",
    opinion: "I support remote work because it gives employees more flexibility. For example, workers can spend less time commuting and more time with their families. As a result, they may have a better work-life balance.",
    sample: "I agree with Emma’s idea because remote work gives employees more flexibility. To be specific, workers can save commuting time and manage their daily schedules more easily. For example, a parent who works from home may have more time to prepare dinner and care for their children. As a result, employees may have a better work-life balance.",
  },
  {
    topic: "Is Homework Beneficial?",
    name: "Daniel",
    opinion: "I think homework is beneficial because regular practice reinforces classroom learning. For example, students can review important concepts after school. As a result, they are more likely to remember what they have learned.",
    sample: "I agree with Daniel’s idea because homework gives students regular practice. To explain, reviewing a lesson at home helps students remember important concepts from class. For example, completing a few math problems after school can help students understand a new formula. As a result, students are more likely to remember what they have learned.",
  },
  {
    topic: "Should Schools Require Community Service?",
    name: "Olivia",
    opinion: "I believe community service should be required because it teaches responsibility. For example, students can volunteer at local organizations and learn to help others. As a result, they become more caring members of society.",
    sample: "I agree with Olivia’s idea because community service teaches students responsibility. To be specific, students learn to use their time and effort to support other people. For example, they can volunteer at a local food bank or help clean a neighborhood park. As a result, they can become more caring members of society.",
  },
  {
    topic: "Should Autonomous Public Transit Be Introduced?",
    name: "Ryan",
    opinion: "I support autonomous public transit because it can improve safety. For example, technology does not become tired or distracted while operating vehicles. As a result, public transportation could become safer.",
    sample: "I agree with Ryan’s idea because autonomous public transit can improve safety. To explain, technology does not become tired or distracted while operating a vehicle. For example, an autonomous bus can use sensors to notice obstacles and stop quickly. As a result, public transportation could become safer for passengers.",
  },
  {
    topic: "Should University Education Be Free?",
    name: "Sophia",
    opinion: "I think university education should be free because everyone deserves equal opportunities. For example, students from low-income families could continue their education without financial stress. As a result, more people could achieve their goals.",
    sample: "I agree with Sophia’s idea because everyone deserves an equal opportunity to attend university. To be specific, high tuition fees can prevent capable students from continuing their education. For example, students from low-income families could study without worrying about large loans. As a result, more people could achieve their academic and career goals.",
  },
  {
    topic: "Should Social Media Be Restricted for Teenagers?",
    name: "Ethan",
    opinion: "I believe social media can be beneficial because it helps people stay connected. For example, teenagers can communicate with friends and share ideas online. As a result, they can maintain important relationships.",
    sample: "I agree with Ethan’s idea because social media helps teenagers stay connected. To explain, online communication can help them maintain friendships when they cannot meet in person. For example, teenagers can share messages and ideas with friends who live far away. As a result, they can maintain important relationships.",
  },
  {
    topic: "Should Zoos Continue to Exist?",
    name: "Grace",
    opinion: "I support zoos because they help protect endangered animals. For example, some zoos participate in breeding programs to increase animal populations. As a result, certain species may avoid extinction.",
    sample: "I agree with Grace’s idea because zoos can help protect endangered animals. To be specific, well-managed zoos provide safe habitats and support breeding programs. For example, zoo experts can care for animals whose populations are very small in the wild. As a result, certain species may avoid extinction.",
  },
  {
    topic: "Should Governments Spend Money on Space Exploration?",
    name: "Chloe",
    opinion: "I think governments should spend money on space exploration because it can lead to important discoveries. For example, space research can create new technology that is useful in daily life. As a result, society can benefit from scientific progress.",
    sample: "I agree with Chloe’s idea because space exploration can lead to useful discoveries. To be specific, scientists develop new tools and technology while studying space. For example, space research has helped improve satellites used for weather forecasts and communication. As a result, investing in space exploration can benefit people’s daily lives.",
  },
];

const vocabulary = [
  ["stenography", "a system of writing rapidly by using special symbols", "속기술"],
  ["transcription", "a written copy of spoken words or another text", "필사본, 기록"],
  ["indispensable", "so important or useful that it cannot be replaced", "필수적인"],
  ["collusion", "secret cooperation for an illegal or dishonest purpose", "공모, 결탁"],
  ["corroborate", "to provide evidence that confirms a statement or theory", "입증하다, 확증하다"],
  ["reticent", "unwilling to reveal thoughts, feelings, or information", "말을 아끼는, 과묵한"],
  ["incriminate", "to make someone appear guilty of a crime or wrongdoing", "죄를 씌우다, 연루시키다"],
  ["clandestine", "kept secret because it is improper or unlawful", "은밀한, 비밀의"],
  ["subterfuge", "a deceptive strategy used to hide a true purpose", "속임수, 계략"],
  ["retribution", "punishment given in return for a wrong or harmful act", "응징, 보복"],
];

const toeflDay1Vocabulary = [
  ["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다, 지지자"],
  ["amplify", "확대하다, 증폭시키다"], ["autonomous", "자율적인"], ["bolster", "강화하다, 북돋우다"],
  ["causal", "인과 관계의"], ["corroborate", "입증하다, 확증하다"], ["crucial", "결정적인, 매우 중요한"],
  ["cumulative", "누적되는"], ["deliberate", "신중한, 의도적인"], ["detrimental", "해로운"],
  ["discern", "식별하다, 알아차리다"], ["disseminate", "널리 퍼뜨리다"], ["dominant", "지배적인, 우세한"],
  ["explicit", "명백한, 명시적인"], ["facilitate", "촉진하다, 용이하게 하다"], ["formidable", "감당하기 어려운, 강력한"],
  ["inevitable", "불가피한"], ["innovative", "혁신적인"], ["integral", "필수적인, 완전한 일부를 이루는"],
  ["justify", "정당화하다"], ["legitimate", "정당한, 합법적인"], ["mandatory", "의무적인"],
  ["nuanced", "미묘한 차이가 있는"], ["objective", "객관적인, 목표"], ["prevalent", "널리 퍼진"],
  ["prospective", "장래의, 예상되는"], ["rigorous", "엄격한, 철저한"], ["synthesize", "종합하다"],
];

const toeflDay1Phrases = [
  ["adverse effects", "부정적인 영향"], ["advocate a policy", "정책을 옹호하다"],
  ["corroborate the evidence", "증거를 확증하다"], ["facilitate learning", "학습을 촉진하다"],
  ["rigorous analysis", "철저한 분석"],
];

const advancedDaySets = {
  2: {
    vocabulary: [
      ["ambiguous", "모호한"], ["arbitrary", "임의적인, 제멋대로의"], ["coherent", "일관성 있는"],
      ["compelling", "설득력 있는"], ["conventional", "전통적인, 관습적인"], ["discrepancy", "차이, 불일치"],
      ["empirical", "경험적, 실증적인"], ["enhance", "향상시키다"], ["exacerbate", "악화시키다"],
      ["feasible", "실행 가능한"], ["fluctuate", "변동하다"], ["hypothesis", "가설"], ["inherent", "내재된, 타고난"],
      ["intrinsic", "본질적인, 내재적인"], ["marginal", "미미한, 주변적인"], ["mitigate", "완화하다"],
      ["paradigm", "전형, 사고의 틀"], ["persistent", "지속적인"], ["plausible", "그럴듯한, 타당한"],
      ["preliminary", "예비의, 초기의"], ["profound", "깊은, 심오한"], ["prominent", "두드러진, 저명한"],
      ["radical", "급진적인, 근본적인"], ["refine", "개선하다, 정제하다"], ["resilient", "회복력 있는"],
      ["scrutinize", "면밀히 조사하다"], ["subsequent", "그 이후의"], ["substantial", "상당한, 중요한"],
      ["valid", "타당한, 유효한"], ["viable", "실행 가능한, 생존 가능한"],
    ],
    phrases: [["empirical evidence", "실증적 증거"], ["mitigate the impact", "영향을 완화하다"], ["a plausible explanation", "그럴듯한 설명"], ["scrutinize the data", "자료를 면밀히 조사하다"], ["subsequent research", "이후의 연구"]],
  },
  3: {
    vocabulary: [
      ["accumulate", "축적하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["analogous", "유사한, 비슷한"],
      ["ascertain", "확인하다, 알아내다"], ["coherent", "일관성 있는"], ["coincide", "동시에 일어나다, 일치하다"],
      ["collapse", "붕괴하다"], ["commence", "시작하다"], ["compensate", "보상하다"], ["constrain", "제한하다"],
      ["contradict", "모순되다"], ["conventional", "전통적인, 관습적인"], ["decline", "감소하다"],
      ["derive", "얻다, 유래하다"], ["detect", "감지하다, 발견하다"], ["deviate", "벗어나다"],
      ["encounter", "마주치다, 접하다"], ["exert", "행사하다, 가하다"], ["fluctuate", "변동하다"],
      ["imply", "암시하다"], ["impose", "부과하다, 강요하다"], ["incorporate", "포함하다, 통합하다"],
      ["indicate", "나타내다, 보여주다"], ["infer", "추론하다"], ["intervene", "개입하다"],
      ["manipulate", "조작하다"], ["modify", "수정하다, 변경하다"], ["negligible", "무시할 만한"], ["obtain", "얻다"],
    ],
    phrases: [["accumulate evidence", "증거를 축적하다"], ["allocate resources", "자원을 할당하다"], ["contradict a theory", "이론과 모순되다"], ["exert influence", "영향력을 행사하다"], ["infer meaning", "의미를 추론하다"]],
  },
  4: {
    vocabulary: [
      ["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"],
      ["aggregate", "합계, 집합체"], ["amend", "수정하다"], ["anticipate", "예상하다"], ["apparent", "명백한, 분명한"],
      ["bias", "편견, 편향"], ["clarify", "명확히 하다"], ["comparable", "비교할 만한"], ["complement", "보완하다"],
      ["comprehensive", "포괄적인"], ["conceive", "생각해 내다"], ["consensus", "합의"], ["contradict", "모순되다"],
      ["controversy", "논란"], ["criterion", "기준"], ["deduct", "빼다, 공제하다"], ["deteriorate", "악화되다"],
      ["dimension", "측면, 차원"], ["displace", "대체하다, 이동시키다"], ["diverse", "다양한"], ["eliminate", "제거하다"],
      ["equivalent", "동등한"], ["exceed", "초과하다"], ["exploit", "활용하다, 착취하다"], ["fundamental", "근본적인"],
      ["generate", "발생시키다, 만들어 내다"], ["hierarchy", "계층, 위계"],
    ],
    phrases: [["abolish a system", "제도를 폐지하다"], ["apparent reason", "명백한 이유"], ["reach a consensus", "합의에 도달하다"], ["exceed expectations", "기대를 초과하다"], ["fundamental principle", "근본 원칙"]],
  },
} as const;

const toeflDay5Vocabulary = [
  ["adapt", "적응하다"], ["adjacent", "인접한"], ["allocate", "할당하다"], ["alter", "바꾸다, 변경하다"],
  ["analyze", "분석하다"], ["apparent", "명백한, 분명한"], ["approximate", "대략적인"], ["assess", "평가하다"],
  ["attribute", "원인으로 여기다"], ["beneficial", "유익한"], ["capacity", "능력, 수용력"], ["cease", "중단되다, 멈추다"],
  ["circumstance", "상황"], ["coincide", "동시에 일어나다, 일치하다"], ["compensate", "보상하다"],
  ["component", "구성 요소"], ["considerable", "상당한"], ["consist", "구성되다"], ["constant", "지속적인, 끊임없는"],
  ["contribute", "기여하다"], ["conventional", "전통적인, 관습적인"], ["derive", "얻다, 유래하다"],
  ["detect", "감지하다, 발견하다"], ["diminish", "줄어들다, 약화시키다"], ["distinguish", "구별하다"],
  ["emerge", "나타나다"], ["enhance", "향상시키다"], ["establish", "설립하다, 확립하다"],
  ["estimate", "추정하다"], ["evaluate", "평가하다"],
];

const toeflDay5Phrases = [
  ["adapt to change", "변화에 적응하다"], ["allocate resources", "자원을 할당하다"],
  ["assess the impact", "영향을 평가하다"], ["contribute to development", "발전에 기여하다"],
  ["establish a connection", "관련성을 확립하다"],
];

const toeflDay6Vocabulary = [
  ["abate", "약해지다, 감소하다"], ["anomalous", "이례적인, 변칙적인"], ["articulate", "명확히 표현하다"],
  ["circumvent", "우회하다, 피하다"], ["compatible", "양립할 수 있는"], ["contingent", "~에 달려 있는, 조건부의"],
  ["converge", "한곳으로 모이다, 수렴하다"], ["credible", "신뢰할 수 있는"], ["delineate", "상세히 설명하다, 윤곽을 그리다"],
  ["diminish", "감소시키다, 줄어들다"], ["discrete", "별개의, 분리된"], ["distort", "왜곡하다"],
  ["elucidate", "명확히 설명하다"], ["encompass", "포함하다, 아우르다"], ["foster", "촉진하다, 육성하다"],
  ["impartial", "공정한, 편견 없는"], ["impede", "방해하다, 지연시키다"], ["invoke", "언급하다, 적용하다"],
  ["latent", "잠재된, 숨어 있는"], ["obsolete", "더 이상 사용되지 않는, 구식의"], ["pervasive", "널리 퍼져 있는"],
  ["reconcile", "조화시키다, 화해시키다"], ["redundant", "불필요한, 중복되는"], ["salient", "가장 두드러진, 중요한"],
  ["skeptical", "회의적인, 의심하는"], ["sporadic", "간헐적인, 산발적인"], ["stringent", "엄격한, 까다로운"],
  ["tentative", "잠정적인, 확실하지 않은"], ["undermine", "약화시키다, 훼손하다"], ["validate", "입증하다, 타당성을 확인하다"],
];

const toeflDay6Phrases = [
  ["articulate an idea", "생각을 명확히 표현하다"],
  ["foster development", "발전을 촉진하다"],
  ["impede progress", "진전을 방해하다"],
  ["a pervasive influence", "널리 퍼진 영향"],
  ["validate the results", "결과의 타당성을 확인하다"],
];

const toeflDay7Vocabulary = [
  ["acquiesce", "마지못해 동의하다, 묵인하다"], ["augment", "증가시키다, 증대하다"],
  ["coalesce", "합쳐지다, 하나가 되다"], ["concede", "인정하다, 양보하다"],
  ["concurrent", "동시에 일어나는"], ["confer", "상의하다, 부여하다"],
  ["conspicuous", "눈에 잘 띄는"], ["constitute", "구성하다, ~에 해당하다"],
  ["deplete", "고갈시키다"], ["diffuse", "퍼뜨리다, 확산시키다"],
  ["dissent", "반대하다, 의견 차이"], ["elicit", "이끌어 내다"],
  ["enduring", "오래 지속되는"], ["entail", "수반하다, 필요로 하다"],
  ["equivocal", "애매한, 명확하지 않은"], ["formulate", "만들어 내다, 공식화하다"],
  ["impetus", "자극, 추진력"], ["inhibit", "억제하다, 방해하다"],
  ["innate", "타고난, 선천적인"], ["integrity", "진실성, 완전성"],
  ["mediate", "중재하다"], ["perpetuate", "지속시키다"],
  ["pertinent", "관련 있는, 적절한"], ["predominant", "지배적인, 가장 두드러진"],
  ["reciprocal", "상호 간의"], ["replenish", "보충하다, 다시 채우다"],
  ["subordinate", "하위의, 종속된"], ["transient", "일시적인, 단기 체류의"],
  ["ubiquitous", "어디에나 있는"], ["unprecedented", "전례 없는"],
];

const toeflDay7Phrases = [
  ["augment capacity", "능력을 증대하다"],
  ["elicit a response", "반응을 이끌어 내다"],
  ["inhibit growth", "성장을 억제하다"],
  ["pertinent evidence", "관련 있는 증거"],
  ["unprecedented change", "전례 없는 변화"],
];

const toeflDay8Vocabulary = [
  ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["prolonged", "장기간의, 오래 지속되는"],
  ["pollination", "수분 (꽃가루받이)"], ["epidemic", "유행병, 급속한 확산"], ["infectious", "전염성의"],
  ["catalyst", "촉매, 변화의 계기"], ["profound", "깊은, 심오한"], ["intuition", "직관"],
  ["divert", "방향을 바꾸다, 전환하다"], ["linear", "직선의, 선형적인"], ["vertical", "수직의"],
  ["wear away", "닳아 없어지다, 침식되다"], ["erode", "침식하다, 약화시키다"], ["conservation", "보존, 보호"],
  ["postulate", "가정하다, 이론으로 제시하다"], ["surrender", "포기하다, 항복하다"], ["alternative", "대안, 대체 가능한"],
  ["forgo", "포기하다, 삼가다"], ["trade-off", "절충, 상충 관계"], ["sacrifice", "희생하다, 희생"],
  ["figure out", "이해하다, 해결하다"], ["traffic congestion", "교통 혼잡"], ["obstacle", "장애물"],
  ["radiate", "방출하다, 퍼져 나가다"], ["authority", "권위, 당국"], ["liberty", "자유"],
  ["textile", "직물, 섬유"], ["altitude", "고도"], ["humidity", "습도"],
];

const toeflDay8Phrases = [
  ["exacerbate a problem", "문제를 악화시키다"],
  ["a profound effect", "깊은 영향"],
  ["environmental conservation", "환경 보존"],
  ["a viable alternative", "실행 가능한 대안"],
  ["overcome an obstacle", "장애물을 극복하다"],
];

const toeflDay9Vocabulary = [
  ["humanism", "인문주의, 인간 중심주의"], ["decipher", "해독하다, 의미를 알아내다"], ["acquisition", "습득, 획득"],
  ["babble", "옹알이하다; 알아듣기 어렵게 말하다"], ["predisposition", "성향, 소인"], ["folklore", "민간 설화, 민속 문화"],
  ["ethnic", "민족의, 종족의"], ["heritage", "유산, 전통"], ["replicate", "복제하다, 재현하다"],
  ["bold", "대담한, 선명한"], ["collective", "집단의, 공동의"], ["notion", "개념, 생각"],
  ["norm", "규범, 일반적인 기준"], ["inherently", "본질적으로"], ["alignment", "조정, 일치, 정렬"],
  ["discrepancy", "불일치, 차이"], ["pivotal", "중추적인, 매우 중요한"], ["assess", "평가하다"],
  ["utility", "유용성, 효용"], ["budget", "예산"], ["intermittent", "간헐적인"],
  ["volatile", "변동이 심한, 불안정한"], ["residue", "잔여물, 잔류물"], ["disposal", "처리, 폐기"],
  ["hail", "우박"], ["updraft", "상승 기류"], ["droplet", "작은 물방울"],
  ["remnant", "잔해, 남은 부분"], ["fundamental", "근본적인, 필수적인"], ["genetic modification", "유전자 변형"],
];

const toeflDay9Phrases = [
  ["cultural heritage", "문화유산"], ["replicate the results", "결과를 재현하다"],
  ["a pivotal role", "중추적인 역할"], ["assess the utility", "유용성을 평가하다"],
  ["genetic modification", "유전자 변형"],
];

const toeflDay10Vocabulary = [
  ["virtually", "사실상, 거의"], ["medium", "매체, 수단; 중간의"], ["delineate", "상세히 설명하다, 윤곽을 나타내다"],
  ["tangible", "유형의, 명백한"], ["artifact", "인공물, 유물"], ["frequency", "빈도; 주파수"],
  ["wavelength", "파장"], ["celestial", "천체의, 하늘의"], ["compress", "압축하다"],
  ["complement", "보완하다; 보완물"], ["generalizability", "일반화 가능성"], ["consumption", "소비, 소모"],
  ["demolition", "철거, 파괴"], ["cognitive", "인지의, 인지적인"], ["extraterrestrial", "외계의; 외계 생명체"],
  ["demographics", "인구 통계, 인구 특성"], ["phenomenon", "현상"], ["suppression", "억제, 진압"],
  ["entitle", "자격을 주다, 권리를 부여하다"], ["foster", "촉진하다, 육성하다"], ["abuse", "남용하다; 학대하다"],
  ["discrimination", "차별; 구별"], ["uphold", "지지하다, 유지하다"], ["vibrant", "활기찬, 생동감 있는"],
  ["sustainability", "지속 가능성"], ["pesticide", "살충제, 농약"], ["yield", "산출하다; 생산량"],
  ["chronic", "만성적인, 장기간 지속되는"], ["flourish", "번성하다, 잘 자라다"], ["rationality", "합리성"],
];

const toeflDay10Phrases = [
  ["a tangible benefit", "명백한 이점"], ["cognitive development", "인지 발달"],
  ["uphold a principle", "원칙을 지키다"], ["environmental sustainability", "환경적 지속 가능성"],
  ["increase crop yield", "작물 생산량을 늘리다"],
];

const toeflDay11Vocabulary = [
  ["sophisticated", "정교한, 세련된"], ["nocturnal", "야행성의, 밤에 활동하는"], ["exceptional", "뛰어난, 예외적인"],
  ["swiftly", "신속하게, 빠르게"], ["mechanism", "기제, 작동 원리"], ["secrete", "분비하다"],
  ["bloodstream", "혈류"], ["surge", "급증하다; 급증"], ["enrollment certification", "재학 증명서, 등록 증명서"],
  ["registrar", "학적 담당자, 등록 담당관"], ["appliance", "가전제품, 기기"], ["retail outlet", "소매점, 판매점"],
  ["amenity", "편의 시설"], ["pleasant", "쾌적한, 기분 좋은"], ["commitment", "약속, 헌신"],
  ["alternative", "대안; 대체 가능한"], ["thorough", "철저한, 면밀한"], ["windowsill", "창턱"],
  ["outstanding balance", "미지불 잔액"], ["installation", "설치"], ["designated", "지정된"],
  ["possession", "소유, 소지품"], ["destination", "목적지"], ["be on hand", "준비되어 있다, 가까이에 있다"],
  ["headquarters", "본사, 본부"], ["representative", "대표자, 담당자"], ["cozy", "아늑한"],
  ["inspection", "점검, 검사"], ["exclusive", "독점적인, 전용의"], ["receptionist", "접수 담당자"],
];

const toeflDay11Phrases = [
  ["a sophisticated mechanism", "정교한 작동 원리"], ["enter the bloodstream", "혈류로 들어가다"],
  ["an outstanding balance", "미지불 잔액"], ["a designated area", "지정된 구역"],
  ["conduct an inspection", "점검을 실시하다"],
];

const reviewTests = {
  "1-3": {
    partA: [["abrupt", "갑작스러운"], ["adverse", "불리한, 해로운"], ["advocate", "옹호하다; 옹호자"], ["amplify", "증폭시키다"], ["autonomous", "자율적인"], ["ambiguous", "모호한"], ["compelling", "설득력 있는"], ["empirical", "경험적, 실증적인"], ["accumulate", "축적하다"], ["allocate", "할당하다"]],
    partB: [["강화하다, 북돋우다", "bolster"], ["인과 관계의", "causal"], ["확증하다, 뒷받침하다", "corroborate"], ["결정적인, 매우 중요한", "crucial"], ["불일치, 차이", "discrepancy"], ["실행 가능한", "feasible"], ["완화하다", "mitigate"], ["회복력 있는", "resilient"], ["유사한, 비슷한", "analogous"], ["확인하다, 알아내다", "ascertain"]],
    bank: ["adjacent", "coherent", "coincide", "collapse", "constrain", "derive", "detect", "encounter", "exacerbate", "exert", "fluctuate", "hypothesis", "inherent", "plausible", "scrutinize"],
    blanks: [["A strong academic essay should present a __________ argument from beginning to end.", "coherent"], ["A shortage of clean water may __________ existing health problems.", "exacerbate"], ["Temperatures can __________ greatly between day and night in the desert.", "fluctuate"], ["The researchers developed a __________ before collecting the data.", "hypothesis"], ["Editors must __________ every source before publishing the report.", "scrutinize"], ["The laboratory is located in a building __________ to the library.", "adjacent"], ["The two historical events happened to __________ in the same year.", "coincide"], ["Limited funding may __________ the scope of the research project.", "constrain"], ["Many English words __________ from Latin or Greek roots.", "derive"], ["The instrument can __________ very small changes in air pressure.", "detect"]],
  },
  "4-6": {
    partA: [["abolish", "폐지하다"], ["abstract", "추상적인"], ["abundant", "풍부한"], ["accommodate", "수용하다, 맞추다"], ["aggregate", "합계, 집합체"], ["articulate", "명확히 표현하다"], ["converge", "한곳으로 모이다, 수렴하다"], ["delineate", "상세히 설명하다"], ["elucidate", "명확히 설명하다"], ["pervasive", "널리 퍼져 있는"]],
    partB: [["수정하다", "amend"], ["예상하다", "anticipate"], ["명백한, 분명한", "apparent"], ["편견, 편향", "bias"], ["비교할 만한", "comparable"], ["보완하다", "complement"], ["고갈시키다", "deplete"], ["방해하다, 지연시키다", "impede"], ["잠재된, 숨어 있는", "latent"], ["타당성을 확인하다", "validate"]],
    bank: ["clarify", "comprehensive", "conceive", "consensus", "deteriorate", "dimension", "displace", "encompass", "foster", "impartial", "invoke", "obsolete", "reconcile", "salient", "stringent"],
    blanks: [["The professor asked the student to __________ the main point of the essay.", "clarify"], ["The report provides a __________ analysis of the national education system.", "comprehensive"], ["The committee finally reached a __________ after several hours of discussion.", "consensus"], ["Road conditions may __________ rapidly during a severe winter storm.", "deteriorate"], ["The new highway could __________ hundreds of local residents.", "displace"], ["The course will __________ history, economics, and political science.", "encompass"], ["Good teachers __________ curiosity by encouraging students to ask questions.", "foster"], ["A judge must remain __________ when evaluating the evidence.", "impartial"], ["Many older devices became __________ after digital technology was introduced.", "obsolete"], ["Scientists tried to __________ the conflicting results of the two studies.", "reconcile"]],
  },
  "7-10": {
    partA: [["acquiesce", "마지못해 동의하다"], ["augment", "증가시키다"], ["coalesce", "합쳐지다"], ["conspicuous", "눈에 잘 띄는"], ["communal", "공동의, 공동체의"], ["exacerbate", "악화시키다"], ["humanism", "인문주의"], ["decipher", "해독하다"], ["virtually", "사실상, 거의"], ["tangible", "유형의, 명백한"]],
    partB: [["고갈시키다", "deplete"], ["반대하다; 의견 차이", "dissent"], ["이끌어 내다", "elicit"], ["오래 지속되는", "enduring"], ["촉매, 변화의 계기", "catalyst"], ["직관", "intuition"], ["민간 설화", "folklore"], ["일반화 가능성", "generalizability"], ["철거, 파괴", "demolition"], ["지속 가능성", "sustainability"]],
    bank: ["alternative", "assess", "celestial", "chronic", "compress", "discrepancy", "flourish", "frequency", "pesticide", "pivotal", "replicate", "residue", "suppression", "uphold", "wavelength"],
    blanks: [["Researchers attempted to __________ the original experiment under identical conditions.", "replicate"], ["Teachers use several methods to __________ students’ progress.", "assess"], ["The discovery played a __________ role in the development of modern medicine.", "pivotal"], ["There was a serious __________ between the two sets of financial records.", "discrepancy"], ["Computer systems can __________ digital files to reduce the storage space required.", "compress"], ["A radio receiver must be tuned to the correct __________.", "frequency"], ["The constitution requires courts to __________ the rights of all citizens.", "uphold"], ["Some agricultural chemicals leave a harmful __________ in the soil.", "residue"], ["The patient suffers from __________ pain that has continued for several years.", "chronic"], ["Small businesses began to __________ after the local economy recovered.", "flourish"]],
  },
} as const;

const printDataKeys = ["printDay5", "printSpeaking", "printEmailWriting", "printDiscussionWriting", "printBuildSentence", "printReading"] as const;

type PrintSetting = { key: typeof printDataKeys[number]; value: string };

function showPrintPageFallback(printUrl: string) {
  const existingFallback = document.getElementById("print-page-fallback");
  if (existingFallback instanceof HTMLAnchorElement) {
    existingFallback.href = printUrl;
    return;
  }

  const fallback = document.createElement("a");
  fallback.id = "print-page-fallback";
  fallback.href = printUrl;
  fallback.target = "_blank";
  fallback.rel = "noreferrer";
  fallback.textContent = "Open print page";
  fallback.setAttribute("role", "status");
  Object.assign(fallback.style, {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: "9999",
    padding: "13px 18px",
    borderRadius: "999px",
    background: "#173f67",
    color: "#ffffff",
    fontWeight: "800",
    textDecoration: "none",
    boxShadow: "0 10px 28px rgba(23, 63, 103, 0.28)",
  });
  document.body.appendChild(fallback);
}

function printCurrentPage(setting?: PrintSetting) {
  if (window.self !== window.top) {
    const printUrl = new URL(window.location.href);
    printUrl.searchParams.set("print", "1");
    const selectedResource = document.querySelector<HTMLElement>("main")?.dataset.selectedResource;
    if (selectedResource && setting?.key !== "printReading") printUrl.searchParams.set("resource", selectedResource);
    if (setting) {
      printUrl.searchParams.set("printKey", setting.key);
      printUrl.searchParams.set("printValue", setting.value);
    } else {
      printUrl.searchParams.delete("printKey");
      printUrl.searchParams.delete("printValue");
    }

    let printWindow: Window | null = null;
    try {
      printWindow = window.open(printUrl.toString(), "_blank");
    } catch {
      // A sandboxed side pane can block popup creation.
    }

    if (printWindow) {
      printWindow.opener = null;
      printWindow.focus();
      return;
    }

    showPrintPageFallback(printUrl.toString());
    return;
  }

  const selector = setting?.key === "printReading"
    ? ".rd-sheet"
    : setting?.key === "printBuildSentence"
    ? `.build-sentence-${setting.value}-page`
    : setting?.key === "printDiscussionWriting"
    ? `.discussion-${setting.value === "samples" ? "samples" : setting.value}-page`
    : setting?.key === "printEmailWriting"
      ? `.email-${setting.value}-page`
      : setting?.key === "printSpeaking"
        ? `.speaking-${setting.value}-page`
        : null;

  document.getElementById("studio-print-root")?.remove();
  const printable = selector ? document.querySelector(selector) : null;
  let printRoot: HTMLElement | null = null;
  let fitReading: (() => void) | undefined;
  if (printable) {
    printRoot = document.createElement("div");
    printRoot.id = "studio-print-root";
    const copy = printable.cloneNode(true) as HTMLElement;
    copy.removeAttribute("id");
    copy.querySelectorAll("button, .student-print-footer, .material-actions").forEach(node => node.remove());
    printRoot.appendChild(copy);
    document.body.appendChild(printRoot);
    if (setting?.key === "printReading") {
      // Measure the complete sheet, including answers and book reference.
      // Reserve 7 mm for font metrics and printer rounding on a 277 mm page.
      printRoot.classList.add("rd-measure");
      const maxHeight = 270 * 96 / 25.4;
      copy.style.lineHeight = "1.24";
      fitReading = () => {
        if (!copy.getBoundingClientRect().width) return;
        for (let size = 11.5; size >= 7; size -= 0.25) {
          copy.style.fontSize = size + "pt";
          if (copy.getBoundingClientRect().height <= maxHeight && copy.scrollWidth <= copy.clientWidth) break;
        }
      };
      fitReading();
      window.addEventListener("beforeprint", fitReading);
      printRoot.classList.remove("rd-measure");
    }
  }

  const body = document.body;

  printDataKeys.forEach((key) => delete body.dataset[key]);
  if (setting) body.dataset[setting.key] = setting.value;

  if (printRoot) body.dataset.studioPrint = "true";
  const cleanUp = () => {
    printDataKeys.forEach((key) => delete body.dataset[key]);
    delete body.dataset.studioPrint;
    if (fitReading) window.removeEventListener("beforeprint", fitReading);
    printRoot?.remove();
    window.removeEventListener("afterprint", cleanUp);
  };
  window.addEventListener("afterprint", cleanUp, { once: true });

  // Keep the print call inside the original click event. Safari may block a
  // print dialog when it is delayed through animation frames.
  window.focus();
  try { window.print(); } catch (error) { cleanUp(); throw error; }
}

function readPrintSetting(params: URLSearchParams): PrintSetting | undefined {
  const key = params.get("printKey");
  const value = params.get("printValue");
  if (!key || !value || !printDataKeys.includes(key as PrintSetting["key"])) return undefined;
  return { key: key as PrintSetting["key"], value };
}

function printDay5(section: "list" | "test" | "test1" | "test2" | "answers") {
  printCurrentPage({ key: "printDay5", value: section });
}

function VocabularyTestPrintButtons() {
  return (
    <div className="test-print-buttons" aria-label="Print vocabulary tests separately">
      <button onClick={() => printDay5("test1")}>Print Test 1 (A–C)</button>
      <button onClick={() => printDay5("test2")}>Print Test 2 (D–F)</button>
    </div>
  );
}

function printSpeaking(section: "student" | "teacher") {
  printCurrentPage({ key: "printSpeaking", value: section });
}

function printEmailWriting(section: "student" | "teacher") {
  printCurrentPage({ key: "printEmailWriting", value: section });
}

function printDiscussionWriting(section: "student" | "samples" | "teacher" | "background") {
  printCurrentPage({ key: "printDiscussionWriting", value: section });
}

function ToeflDay1Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 1 vocabulary list">
        {toeflDay1Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay1Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const advancedDayTests = {
  2: {
    partA: ["ambiguous", "compelling", "discrepancy", "empirical", "feasible", "hypothesis", "inherent", "plausible", "scrutinize"],
    partAAnswers: ["모호한", "설득력 있는", "차이, 불일치", "경험적, 실증적인", "실행 가능한", "가설", "내재된, 타고난", "그럴듯한, 타당한", "면밀히 조사하다"],
    partB: ["임의적인, 제멋대로의", "일관성 있는", "악화시키다", "변동하다", "본질적인, 내재적인", "완화하다", "지속적인", "회복력 있는", "실행 가능한, 생존 가능한"],
    partBAnswers: ["arbitrary", "coherent", "exacerbate", "fluctuate", "intrinsic", "mitigate", "persistent", "resilient", "viable"],
    partC: ["to make something better or more effective", "based on reason or evidence; acceptable or correct", "coming after something else in time or order", "large or important enough to have an effect", "a model or pattern of thinking about something"],
    partCAnswers: ["enhance", "valid", "subsequent", "substantial", "paradigm"],
    bank: "conventional / marginal / preliminary / prominent / refine / radical / intrinsic / coherent / substantial / empirical",
    partD: ["The student revised the essay several times to __________ his argument.", "The professor gave a __________ explanation that was easy to follow.", "The study is still in the __________ stage, so more research is needed.", "The new law caused a __________ change in the education system.", "Reading books is a more __________ way of studying than using only short videos.", "The scientist became a __________ figure in the field of climate research."],
    partDAnswers: ["refine", "coherent", "preliminary", "radical", "conventional", "prominent"],
    sentenceWords: ["mitigate", "profound"],
    phraseKorean: ["empirical evidence", "mitigate the impact"],
    phraseKoreanAnswers: ["실증적 증거", "영향을 완화하다"],
    phraseEnglish: ["그럴듯한 설명", "자료를 면밀히 조사하다", "이후의 연구"],
    phraseEnglishAnswers: ["a plausible explanation", "scrutinize the data", "subsequent research"],
  },
  3: {
    partA: ["accumulate", "adjacent", "allocate", "analogous", "ascertain", "coincide", "collapse", "commence", "constrain"],
    partAAnswers: ["축적하다", "인접한", "할당하다", "유사한, 비슷한", "확인하다, 알아내다", "동시에 일어나다, 일치하다", "붕괴하다", "시작하다", "제한하다"],
    partB: ["보상하다", "모순되다", "전통적인, 관습적인", "감소하다", "얻다, 유래하다", "감지하다, 발견하다", "벗어나다", "마주치다, 접하다", "행사하다, 가하다"],
    partBAnswers: ["compensate", "contradict", "conventional", "decline", "derive", "detect", "deviate", "encounter", "exert"],
    partC: ["to change often, especially from one level or amount to another", "to suggest something without saying it directly", "to force someone to accept a rule, tax, or burden", "to include something as part of a larger whole", "to form an opinion based on evidence or reasoning"],
    partCAnswers: ["fluctuate", "imply", "impose", "incorporate", "infer"],
    bank: "accumulate / allocate / contradict / infer / modify / obtain / intervene / manipulate / negligible / indicate",
    partD: ["Scientists continued to __________ evidence over many years.", "The government must __________ resources carefully during a crisis.", "The new data seems to __________ the earlier theory.", "Students can __________ meaning from context when they do not know a word.", "The difference was so small that it was almost __________.", "The researchers had to __________ the procedure after discovering an error."],
    partDAnswers: ["accumulate", "allocate", "contradict", "infer", "negligible", "modify"],
    sentenceWords: ["coherent", "fluctuate"],
    phraseKorean: ["accumulate evidence", "allocate resources"],
    phraseKoreanAnswers: ["증거를 축적하다", "자원을 할당하다"],
    phraseEnglish: ["이론과 모순되다", "영향력을 행사하다", "의미를 추론하다"],
    phraseEnglishAnswers: ["contradict a theory", "exert influence", "infer meaning"],
  },
  4: {
    partA: ["abolish", "abstract", "abundant", "accommodate", "aggregate", "amend", "anticipate", "apparent", "bias"],
    partAAnswers: ["폐지하다", "추상적인", "풍부한", "수용하다, 맞추다", "합계, 집합체", "수정하다", "예상하다", "명백한, 분명한", "편견, 편향"],
    partB: ["명확히 하다", "비교할 만한", "보완하다", "포괄적인", "생각해 내다", "합의", "모순되다", "논란", "기준"],
    partBAnswers: ["clarify", "comparable", "complement", "comprehensive", "conceive", "consensus", "contradict", "controversy", "criterion"],
    partC: ["to take away an amount from a total", "to become worse in quality, condition, or value", "one part or aspect of a situation", "to take the place of something or move something from its usual position", "showing many different types or forms"],
    partCAnswers: ["deduct", "deteriorate", "dimension", "displace", "diverse"],
    bank: "eliminate / equivalent / exceed / exploit / fundamental / generate / hierarchy / apparent / controversy / comprehensive",
    partD: ["The school tried to __________ unnecessary rules from the system.", "The two courses are almost __________ in difficulty.", "The company’s profits may __________ expectations this year.", "Some companies __________ natural resources for economic gain.", "Respect for others is a __________ principle in many societies.", "The new policy may __________ considerable public debate."],
    partDAnswers: ["eliminate", "equivalent", "exceed", "exploit", "fundamental", "generate"],
    sentenceWords: ["clarify", "generate"],
    phraseKorean: ["abolish a system", "apparent reason"],
    phraseKoreanAnswers: ["제도를 폐지하다", "명백한 이유"],
    phraseEnglish: ["합의에 도달하다", "기대를 초과하다", "근본 원칙"],
    phraseEnglishAnswers: ["reach a consensus", "exceed expectations", "fundamental principle"],
  },
} as const;

function AdvancedDayMaterial({ day }: { day: 2 | 3 | 4 }) {
  const material = advancedDaySets[day];
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day}</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label={`TOEFL Day ${day} vocabulary list`}>
        {material.vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}
      </div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{material.phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function AdvancedDayTest({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material test-sheet" id={`day${day}-test`}>
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{test.partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the English spelling.</h3><div className="compact-answer-list">{test.partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the correct word for the English definition.</h3><div className="definition-test-list">{test.partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Fill in the blank with the proper word.</h3><p className="word-bank">{test.bank}</p><ol className="fill-list">{test.partD.map((item) => <li key={item}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{test.sentenceWords.map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{test.phraseKorean.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{test.phraseEnglish.map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function AdvancedDayAnswers({ day }: { day: 2 | 3 | 4 }) {
  const test = advancedDayTests[day];
  return (
    <section className="full-material answer-key" id={`day${day}-answers`}>
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day {day} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{test.partAAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{test.partBAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{test.partCAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Fill in the Blank</h3><ol>{test.partDAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol>{test.phraseKoreanAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol><h4>F-2</h4><ol>{test.phraseEnglishAnswers.map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
    </section>
  );
}

function ToeflDay5Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 5 vocabulary list">
        {toeflDay5Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay5Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay6Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 6 vocabulary list">
        {toeflDay6Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay6Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

const testLine = <span className="answer-line" aria-hidden="true" />;

function ToeflDay6Test() {
  const partA = ["abate", "anomalous", "articulate", "circumvent", "compatible", "contingent", "converge", "credible", "delineate"];
  const partB = ["감소시키다, 줄어들다", "별개의, 분리된", "왜곡하다", "명확히 설명하다", "포함하다, 아우르다", "촉진하다, 육성하다", "공정한, 편견 없는", "방해하다, 지연시키다", "언급하다, 적용하다"];
  const partC = [
    "present but hidden or not yet developed",
    "no longer used because something newer exists",
    "spreading widely throughout an area or group",
    "to find a way to make two different ideas or situations compatible",
    "unnecessary because it repeats something or is no longer useful",
  ];
  const partD = [
    <>Many scientists remain <b>__________</b> until the results are supported by additional evidence.</>,
    <>The region experienced only <b>__________</b> rainfall during the long dry season.</>,
    <>The laboratory follows <b>__________</b> safety regulations when handling chemicals.</>,
    <>The committee reached a <b>__________</b> conclusion that may change after further review.</>,
    <>Repeated misinformation can <b>__________</b> public trust in scientific institutions.</>,
    <>Independent researchers attempted to <b>__________</b> the findings by repeating the experiment.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day6-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">credible / impartial / reconcile / salient / skeptical / sporadic / stringent / tentative / undermine / validate</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["credible", "impartial"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["articulate an idea", "foster development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["진전을 방해하다", "널리 퍼진 영향", "결과의 타당성을 확인하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay6Answers() {
  return (
    <section className="full-material answer-key" id="day6-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 6 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["약해지다, 감소하다", "이례적인, 변칙적인", "명확히 표현하다", "우회하다, 피하다", "양립할 수 있는", "~에 달려 있는, 조건부의", "한곳으로 모이다, 수렴하다", "신뢰할 수 있는", "상세히 설명하다, 윤곽을 그리다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diminish", "discrete", "distort", "elucidate", "encompass", "foster", "impartial", "impede", "invoke"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["latent", "obsolete", "pervasive", "reconcile", "redundant"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["skeptical", "sporadic", "stringent", "tentative", "undermine", "validate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>생각을 명확히 표현하다</li><li>발전을 촉진하다</li></ol><h4>F-2</h4><ol><li>impede progress</li><li>a pervasive influence</li><li>validate the results</li></ol></div>
    </section>
  );
}

function ToeflDay7Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 7 vocabulary list">
        {toeflDay7Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay7Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay7Test() {
  const partA = ["acquiesce", "augment", "coalesce", "concede", "concurrent", "confer", "conspicuous", "constitute", "deplete"];
  const partB = ["퍼뜨리다, 확산시키다", "반대하다, 의견 차이", "이끌어 내다", "오래 지속되는", "수반하다, 필요로 하다", "애매한, 명확하지 않은", "만들어 내다, 공식화하다", "자극, 추진력", "억제하다, 방해하다"];
  const partC = [
    "existing naturally from birth rather than learned",
    "the quality of being honest and morally principled",
    "to intervene between people or groups to help resolve a disagreement",
    "to cause a situation, belief, or problem to continue",
    "directly related and important to the matter being considered",
  ];
  const partD = [
    <>Agriculture remains the <b>__________</b> source of employment in the region.</>,
    <>The two countries developed a <b>__________</b> trade relationship that benefits both sides.</>,
    <>Heavy rainfall helped <b>__________</b> the city&apos;s depleted water supply.</>,
    <>The assistant played a <b>__________</b> role while the director made the final decisions.</>,
    <>The medicine produced only a <b>__________</b> improvement that disappeared after a few hours.</>,
    <>Digital devices have become <b>__________</b> in modern classrooms and workplaces.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day7-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">integrity / mediate / pertinent / predominant / reciprocal / replenish / subordinate / transient / ubiquitous / unprecedented</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["unprecedented", "inhibit"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["augment capacity", "elicit a response"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["성장을 억제하다", "관련 있는 증거", "전례 없는 변화"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay7Answers() {
  return (
    <section className="full-material answer-key" id="day7-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 7 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["마지못해 동의하다, 묵인하다", "증가시키다, 증대하다", "합쳐지다, 하나가 되다", "인정하다, 양보하다", "동시에 일어나는", "상의하다, 부여하다", "눈에 잘 띄는", "구성하다, ~에 해당하다", "고갈시키다"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["diffuse", "dissent", "elicit", "enduring", "entail", "equivocal", "formulate", "impetus", "inhibit"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["innate", "integrity", "mediate", "perpetuate", "pertinent"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["predominant", "reciprocal", "replenish", "subordinate", "transient", "ubiquitous"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>능력을 증대하다</li><li>반응을 이끌어 내다</li></ol><h4>F-2</h4><ol><li>inhibit growth</li><li>pertinent evidence</li><li>unprecedented change</li></ol></div>
    </section>
  );
}

function ToeflDay8Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8</h2></div>
        <button onClick={() => printDay5("list")}>Print vocabulary list</button>
      </div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 8 vocabulary list">
        {toeflDay8Vocabulary.map((word, index) => (
          <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>
        ))}
      </div>
      <section className="phrase-section">
        <span className="section-kicker">COMMON TOEFL PHRASES</span>
        <h3>Useful academic combinations</h3>
        <div className="phrase-list">{toeflDay8Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div>
      </section>
    </section>
  );
}

function ToeflDay8Test() {
  const partA = ["communal", "exacerbate", "prolonged", "pollination", "epidemic", "infectious", "catalyst", "profound", "intuition"];
  const partB = ["방향을 바꾸다, 전환하다", "직선의, 선형적인", "수직의", "닳아 없어지다, 침식되다", "침식하다, 약화시키다", "보존, 보호", "가정하다, 이론으로 제시하다", "포기하다, 항복하다", "대안, 대체 가능한"];
  const partC = [
    "to choose not to have or do something",
    "a balance in which gaining one advantage requires accepting a disadvantage",
    "to give up something valuable for another purpose",
    "to understand or solve a problem",
    "a condition in which too many vehicles slow or block movement",
  ];
  const partD = [
    <>Lack of funding remains a major <b>__________</b> to completing the project.</>,
    <>The sun can <b>__________</b> heat across a vast distance.</>,
    <>Local health <b>__________</b> issued new safety guidelines.</>,
    <>The constitution protects individual <b>__________</b> and freedom of expression.</>,
    <>Cotton is widely used in the <b>__________</b> industry.</>,
    <>At high <b>__________</b>, the air becomes thinner and contains less oxygen.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day8-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">altitude / authority / humidity / liberty / obstacle / radiate / textile / trade-off / vertical / conservation</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["humidity", "divert"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["exacerbate a problem", "a profound effect"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["환경 보존", "실행 가능한 대안", "장애물을 극복하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay8Answers() {
  return (
    <section className="full-material answer-key" id="day8-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 8 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["공동의, 공동체의", "악화시키다", "장기간의, 오래 지속되는", "수분 (꽃가루받이)", "유행병, 급속한 확산", "전염성의", "촉매, 변화의 계기", "깊은, 심오한", "직관"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["divert", "linear", "vertical", "wear away", "erode", "conservation", "postulate", "surrender", "alternative"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["forgo", "trade-off", "sacrifice", "figure out", "traffic congestion"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["obstacle", "radiate", "authority", "liberty", "textile", "altitude"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문제를 악화시키다</li><li>깊은 영향</li></ol><h4>F-2</h4><ol><li>environmental conservation</li><li>a viable alternative</li><li>overcome an obstacle</li></ol></div>
    </section>
  );
}

function ToeflDay9Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 9 vocabulary list">{toeflDay9Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay9Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay9Test() {
  const partA = ["humanism", "decipher", "acquisition", "babble", "predisposition", "folklore", "ethnic", "heritage", "replicate", "bold"];
  const partB = ["집단의, 공동의", "개념, 생각", "규범, 일반적인 기준", "본질적으로", "조정, 일치, 정렬", "불일치, 차이", "중추적인, 매우 중요한", "평가하다", "유용성, 효용", "예산"];
  const partC = ["occurring at irregular intervals", "likely to change suddenly and unpredictably", "material left after a process is complete", "the act of getting rid of something", "small balls of ice that fall from clouds"];
  const partD = [
    <>A strong <b>__________</b> can carry water droplets high into a storm cloud.</>,
    <>Each tiny water <b>__________</b> freezes as it rises through the cold air.</>,
    <>Only a small <b>__________</b> of the ancient structure remains today.</>,
    <>Trust is a <b>__________</b> element of successful cooperation.</>,
    <>Scientists continue to debate the benefits and risks of <b>__________</b>.</>,
    <>The sudden <b>__________</b> damaged crops across the region.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day9-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">droplet / fundamental / genetic modification / hail / remnant / updraft / volatile / residue / disposal / intermittent</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["discrepancy", "pivotal"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["cultural heritage", "a pivotal role"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["결과를 재현하다", "유용성을 평가하다", "유전자 변형"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay9Answers() {
  return (
    <section className="full-material answer-key" id="day9-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 9 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay9Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay9Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["intermittent", "volatile", "residue", "disposal", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["updraft", "droplet", "remnant", "fundamental", "genetic modification", "hail"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>문화유산</li><li>중추적인 역할</li></ol><h4>F-2</h4><ol><li>replicate the results</li><li>assess the utility</li><li>genetic modification</li></ol></div>
    </section>
  );
}

function ToeflDay10Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 10 vocabulary list">{toeflDay10Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic combinations</h3><div className="phrase-list">{toeflDay10Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay10Test() {
  const partA = ["virtually", "medium", "delineate", "tangible", "artifact", "frequency", "wavelength", "celestial", "compress", "complement"];
  const partB = ["일반화 가능성", "소비, 소모", "철거, 파괴", "인지의, 인지적인", "외계의; 외계 생명체", "인구 통계, 인구 특성", "현상", "억제, 진압", "자격을 주다, 권리를 부여하다", "촉진하다, 육성하다"];
  const partC = ["to use something wrongly or harmfully", "unfair treatment based on a personal characteristic", "to support or maintain a law, principle, or decision", "full of energy, activity, and life", "the ability to continue without exhausting resources"];
  const partD = [
    <>Farmers reduced their use of chemical <b>__________</b> to protect nearby insects.</>,
    <>Improved irrigation can increase crop <b>__________</b> during dry seasons.</>,
    <>The patient requires long-term treatment for a <b>__________</b> illness.</>,
    <>Local businesses began to <b>__________</b> after tourism returned.</>,
    <>Scientific decisions should be guided by evidence and <b>__________</b>.</>,
    <>The policy aims to prevent the <b>__________</b> of public authority.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day10-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">abuse / chronic / flourish / pesticide / rationality / suppression / yield / vibrant / uphold / consumption</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["phenomenon", "foster"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a tangible benefit", "cognitive development"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["원칙을 지키다", "환경적 지속 가능성", "작물 생산량을 늘리다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay10Answers() {
  return (
    <section className="full-material answer-key" id="day10-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 10 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay10Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{toeflDay10Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["abuse", "discrimination", "uphold", "vibrant", "sustainability"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["pesticide", "yield", "chronic", "flourish", "rationality", "abuse"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>명백한 이점</li><li>인지 발달</li></ol><h4>F-2</h4><ol><li>uphold a principle</li><li>environmental sustainability</li><li>increase crop yield</li></ol></div>
    </section>
  );
}

function ToeflDay11Material() {
  return (
    <section className="full-material toefl-material" id="selected-material">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11</h2></div><button onClick={() => printDay5("list")}>Print vocabulary list</button></div>

      <div className="toefl-vocab-grid" aria-label="TOEFL Day 11 vocabulary list">{toeflDay11Vocabulary.map((word, index) => <div className="toefl-vocab-item" key={word[0]}><span>{String(index + 1).padStart(2, "0")}</span><strong>{word[0]}</strong><p>{word[1]}</p></div>)}</div>
      <section className="phrase-section"><span className="section-kicker">COMMON TOEFL PHRASES</span><h3>Useful academic and practical combinations</h3><div className="phrase-list">{toeflDay11Phrases.map((phrase, index) => <div key={phrase[0]}><span>{index + 1}</span><strong>{phrase[0]}</strong><p>{phrase[1]}</p></div>)}</div></section>
    </section>
  );
}

function ToeflDay11Test() {
  const partA = ["sophisticated", "nocturnal", "exceptional", "swiftly", "mechanism", "secrete", "bloodstream", "surge", "enrollment certification", "registrar"];
  const partB = ["가전제품, 기기", "소매점, 판매점", "편의 시설", "쾌적한, 기분 좋은", "약속, 헌신", "대안; 대체 가능한", "철저한, 면밀한", "창턱", "미지불 잔액", "설치"];
  const partC = ["officially chosen for a particular purpose", "the state of owning something", "the place to which someone or something is going", "available and ready to be used", "the main office of an organization"];
  const partD = [
    <>A company <b>__________</b> will explain the new service to customers.</>,
    <>The small hotel offers a warm and <b>__________</b> place to stay.</>,
    <>A safety <b>__________</b> must be completed before the building opens.</>,
    <>Members receive <b>__________</b> access to the private study room.</>,
    <>Please ask the <b>__________</b> for directions when you enter the office.</>,
    <>All visitors must leave personal <b>__________</b> in the storage area.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day11-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word or phrase.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word or phrase that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">cozy / exclusive / inspection / possession / receptionist / representative / designated / destination / headquarters / be on hand</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["commitment", "thorough"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["a sophisticated mechanism", "enter the bloodstream"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["미지불 잔액", "지정된 구역", "점검을 실시하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay11Answers() {
  return (
    <section className="full-material answer-key" id="day11-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 11 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{toeflDay11Vocabulary.slice(0, 10).map((word) => <li key={word[0]}>{word[1]}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words and Phrases</h3><ol>{toeflDay11Vocabulary.slice(10, 20).map((word) => <li key={word[0]}>{word[0]}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["designated", "possession", "destination", "be on hand", "headquarters"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["representative", "cozy", "inspection", "exclusive", "receptionist", "possessions"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Useful Phrases</h3><h4>F-1</h4><ol><li>정교한 작동 원리</li><li>혈류로 들어가다</li></ol><h4>F-2</h4><ol><li>an outstanding balance</li><li>a designated area</li><li>conduct an inspection</li></ol></div>
    </section>
  );
}

function ReviewTestMaterial({ range }: { range: keyof typeof reviewTests }) {
  const review = reviewTests[range];
  return (
    <>
      <section className="full-material test-sheet" id="selected-material">
        <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED REVIEW</span><h2>Review Test — Days {range}</h2></div><button onClick={() => printDay5("test")}>Print review test</button></div>
        <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
        <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{review.partA.map(([word], index) => <div key={word}><b>{index + 1}. {word}</b>{testLine}</div>)}</div></section>
        <section className="test-part"><span>PART B</span><h3>Write the correct English spelling.</h3><div className="compact-answer-list">{review.partB.map(([meaning], index) => <div key={meaning}><b>{index + 1}. {meaning}</b>{testLine}</div>)}</div></section>
        <section className="test-part review-blank-part"><span>PART C</span><h3>Complete the ten sentences using the word bank.</h3><p className="instructions">Fifteen words are given. Five words will not be used.</p><p className="word-bank">{review.bank.join(" / ")}</p><ol className="fill-list">{review.blanks.map(([sentence]) => <li key={sentence}>{sentence.replace("__________", "____________________")}</li>)}</ol></section>
      </section>
      <section className="full-material answer-key" id={`review-${range}-answers`}>
        <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED REVIEW</span><h2>Review Days {range} — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
        <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{review.partA.map(([word, meaning]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART B</span><h3>English Spelling</h3><ol>{review.partB.map(([meaning, word]) => <li key={word}><b>{word}</b> — {meaning}</li>)}</ol></div>
        <div className="answer-part"><span>PART C</span><h3>Sentence Completion</h3><ol>{review.blanks.map(([, answer]) => <li key={answer}>{answer}</li>)}</ol></div>
      </section>
    </>
  );
}

function ToeflDay1Test() {
  const partA = ["abrupt", "adverse", "advocate", "amplify", "autonomous", "bolster", "causal", "corroborate", "crucial"];
  const partB = ["누적되는", "신중한, 의도적인", "해로운", "식별하다, 알아차리다", "널리 퍼뜨리다", "지배적인, 우세한", "명백한, 명시적인", "촉진하다, 용이하게 하다", "감당하기 어려운, 강력한"];
  const partC = [
    "certain to happen and impossible to avoid",
    "introducing new ideas or methods",
    "necessary and important as a complete part of something",
    "to show or prove that something is reasonable",
    "allowed by law or generally accepted as fair",
  ];
  const partD = [
    <>A good academic response should remain <b>__________</b> and avoid personal bias.</>,
    <>The disease is especially <b>__________</b> in densely populated regions.</>,
    <>The committee conducted a <b>__________</b> review of all available evidence.</>,
    <>Researchers must <b>__________</b> information from several studies before reaching a conclusion.</>,
    <>The author presents a <b>__________</b> argument that recognizes small but important differences.</>,
    <>Several <b>__________</b> students attended an information session before applying.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day1-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">explicit / mandatory / nuanced / objective / prevalent / prospective / rigorous / synthesize / inevitable / innovative</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["bolster", "detrimental"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adverse effects", "advocate a policy"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["증거를 확증하다", "학습을 촉진하다", "철저한 분석"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay1Answers() {
  return (
    <section className="full-material answer-key" id="day1-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 1 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["갑작스러운", "불리한, 해로운", "옹호하다, 지지자", "확대하다, 증폭시키다", "자율적인", "강화하다, 북돋우다", "인과 관계의", "입증하다, 확증하다", "결정적인, 매우 중요한"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["cumulative", "deliberate", "detrimental", "discern", "disseminate", "dominant", "explicit", "facilitate", "formidable"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["inevitable", "innovative", "integral", "justify", "legitimate"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["objective", "prevalent", "rigorous", "synthesize", "nuanced", "prospective"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>부정적인 영향</li><li>정책을 옹호하다</li></ol><h4>F-2</h4><ol><li>corroborate the evidence</li><li>facilitate learning</li><li>rigorous analysis</li></ol></div>
    </section>
  );
}

function ToeflDay5Test() {
  const partA = ["adapt", "allocate", "analyze", "apparent", "assess", "capacity", "cease", "considerable", "conventional"];
  const partB = ["인접한", "바꾸다, 변경하다", "대략적인", "유익한", "상황", "보상하다", "구성 요소", "지속적인, 끊임없는", "기여하다"];
  const partC = [
    "to happen at the same time or to agree exactly",
    "to be made up of particular parts or elements",
    "to obtain something from a particular source",
    "to discover or notice something that is difficult to observe",
    "to recognize or show the difference between two things",
  ];
  const partD = [
    <>Researchers must <b>__________</b> the reliability of the data before drawing a conclusion.</>,
    <>The new program may <b>__________</b> students&apos; ability to think critically.</>,
    <>Scientists <b>__________</b> the decline in the population to habitat loss.</>,
    <>The two universities hope to <b>__________</b> a long-term research partnership.</>,
    <>Experts <b>__________</b> that the project will take approximately three years.</>,
    <>Without proper maintenance, the effectiveness of the system may gradually <b>__________</b>.</>,
  ];
  return (
    <section className="full-material test-sheet" id="day5-test">
      <div className="material-title-row"><div><span>TOEFL VOCABULARY · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Vocabulary Tests</h2></div><VocabularyTestPrintButtons /></div>
      <div className="student-info"><span>Name: ______________________________</span><span>Date: ____________________</span></div>
      <section className="test-part"><span>PART A</span><h3>Write the Korean meaning.</h3><div className="compact-answer-list">{partA.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART B</span><h3>Write the correct English word.</h3><div className="compact-answer-list">{partB.map((item, index) => <div key={item}><b>{index + 1}. {item}</b>{testLine}</div>)}</div></section>
      <section className="test-part"><span>PART C</span><h3>Write the vocabulary word that matches each definition.</h3><div className="definition-test-list">{partC.map((item, index) => <div key={item}><p>{index + 1}. {item}</p><span>→ ______________________________</span></div>)}</div></section>
      <section className="test-part"><span>PART D</span><h3>Complete each sentence with the correct word.</h3><p className="word-bank">adapt / attribute / contribute / diminish / emerge / enhance / establish / estimate / evaluate / distinguish</p><ol className="fill-list">{partD.map((item, index) => <li key={index}>{item}</li>)}</ol></section>
      <section className="test-part"><span>PART E</span><h3>Write your own example sentence using the given word.</h3>{["adapt", "contribute"].map((word, index) => <div className="own-sentence" key={word}><b>{index + 1}. {word}</b><span>Sentence: ___________________________________________________________________</span></div>)}</section>
      <section className="test-part phrase-test"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1. Write the Korean meaning.</h4>{["adapt to change", "allocate resources"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}<h4>F-2. Write the English phrase.</h4>{["영향을 평가하다", "발전에 기여하다", "관련성을 확립하다"].map((phrase) => <div key={phrase}><b>{phrase}</b><span>→ ______________________________</span></div>)}</section>
    </section>
  );
}

function ToeflDay5Answers() {
  return (
    <section className="full-material answer-key" id="day5-answers">
      <div className="material-title-row"><div><span>TEACHER MATERIALS · ADVANCED LEVEL</span><h2>TOEFL Day 5 — Answer Key</h2></div><button onClick={() => printDay5("answers")}>Print answer key</button></div>
      <div className="answer-part"><span>PART A</span><h3>Korean Meanings</h3><ol>{["적응하다", "할당하다", "분석하다", "명백한, 분명한", "평가하다", "능력, 수용력", "중단되다, 멈추다", "상당한", "전통적인, 관습적인"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART B</span><h3>English Words</h3><ol>{["adjacent", "alter", "approximate", "beneficial", "circumstance", "compensate", "component", "constant", "contribute"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART C</span><h3>English Definitions</h3><ol>{["coincide", "consist", "derive", "detect", "distinguish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART D</span><h3>Sentence Completion</h3><ol>{["evaluate", "enhance", "attribute", "establish", "estimate", "diminish"].map((answer) => <li key={answer}>{answer}</li>)}</ol></div>
      <div className="answer-part"><span>PART E</span><h3>Own Sentences</h3><p>Answers will vary. Check that each sentence uses the target word accurately and is grammatically complete.</p></div>
      <div className="answer-part"><span>PART F</span><h3>Common TOEFL Phrases</h3><h4>F-1</h4><ol><li>변화에 적응하다</li><li>자원을 할당하다</li></ol><h4>F-2</h4><ol><li>assess the impact</li><li>contribute to development</li><li>establish a connection</li></ol></div>
    </section>
  );
}

const environmentSpeaking = [
  {
    question: "Have you ever changed one of your daily habits to help protect the environment? What did you do, and what happened?",
    process: "What I changed → Why it was hard or easy → What happened → How I felt",
    clues: [
      "using a reusable shopping bag or water bottle",
      "separating recycling more carefully",
      "using digital notes instead of printing",
      "turning off lights and electronics",
      "walking or using public transportation",
      "avoiding disposable items",
      "choosing eco-friendly products",
    ],
    details: [
      { label: "What you changed", examples: ["I stopped using plastic bags.", "I started bringing my own reusable bag.", "I began using digital notes instead of printing."] },
      { label: "When you changed it", examples: ["About a year ago, …", "A few months ago, I decided to …", "When I learned more about plastic waste, …"] },
      { label: "Why it was difficult or easy", examples: ["At first, I sometimes forgot to bring the bag with me.", "It was easy because I kept the bag near the front door.", "Changing my routine took a little time."] },
      { label: "What happened", examples: ["After a few weeks, it became a natural habit.", "I used fewer disposable items.", "My family started doing the same thing."] },
      { label: "A specific result", examples: ["I reduced plastic waste.", "I also saved a little money.", "I became more careful about what I bought."] },
      { label: "How you felt", examples: ["I felt that I was doing something positive.", "I was proud that a small change made a difference.", "I felt motivated to change another habit."] },
    ],
    endings: [
      "This small change made me feel that I was helping the environment.",
      "After a while, it became part of my daily routine.",
      "It showed me that even a small habit can make a difference.",
    ],
    sample: "I stopped using plastic bags and started bringing my own reusable bag. At first, I sometimes forgot to bring it, so it was a little inconvenient. However, after a few weeks, it became a habit. I also saved a little money because I didn’t have to pay for plastic bags. This small change made me feel that I was helping the environment in my daily life.",
    advanced: "Yes, I have. There are many environmental issues, such as excessive waste, pollution, and the destruction of animal habitats. About a year ago, I decided to stop using plastic bags and started carrying reusable shopping bags instead. At first, it was a little inconvenient, but after a while it became a habit. I also noticed that I was saving money because I no longer had to pay for plastic bags. In addition, I tried to reduce my use of everyday products that contain harmful chemicals because they can end up polluting the environment. It was a small change, but it made me feel that I was doing something positive for the environment.",
  },
  {
    question: "Tell me about a place in nature that left a strong impression on you.",
    process: "Place → When and with whom → What I did → What I noticed → What I learned or felt",
    clues: [
      "a mountain — hiking, sunrise, wildflowers, fresh air",
      "a forest — camping, collecting leaves, birds, plants",
      "a beach — sunset, swimming, shells, clear water",
      "a river or lake — picnic, canoeing, fish, quiet scenery",
      "a national park — trails, waterfalls, wildlife, photos",
      "a botanical garden — flowers, unusual plants, plant names",
      "the countryside — farms, fields, fruit picking, peaceful atmosphere",
    ],
    details: [
      { label: "What the place was", examples: ["One place I still remember is a national park.", "The place was a quiet beach near my hometown.", "I visited a mountain surrounded by untouched nature."] },
      { label: "When and with whom you went", examples: ["I visited it with my family a few years ago.", "I went there during a school trip.", "Last summer, I traveled there with two friends."] },
      { label: "What you did", examples: ["We spent the day hiking and taking pictures.", "We walked along the beach and watched the sunset.", "I collected leaves and learned about different plants."] },
      { label: "What you noticed", examples: ["The air was fresh and the area was very quiet.", "The water was clear, and I could see small fish.", "It was completely different from the busy city."] },
      { label: "A memorable detail", examples: ["I could see mountains, a river, and beautiful natural scenery.", "The sunset changed the sky to orange and pink.", "I heard birds and the sound of wind in the trees."] },
      { label: "What you learned or felt", examples: ["I realized how relaxing and valuable nature can be.", "I felt peaceful and refreshed.", "The experience made me want to protect natural places."] },
    ],
    endings: [
      "That experience made me appreciate nature more.",
      "It helped me realize how beautiful and powerful nature can be.",
      "It made me want to protect natural places.",
      "It is still one of the most memorable places I have ever visited.",
    ],
    sample: "One place I still remember is a national park that I visited with my family a few years ago. The air was fresh, and everything was so quiet compared to the city. We spent the whole day hiking and taking pictures of the mountains and the river. I realized how relaxing nature can be, and since then I’ve tried to spend more time outdoors whenever I have a chance.",
    advanced: "One place I still remember is Mt. Cook, which I visited during a biology camp when I was in secondary school. It was surrounded by lush greenery and untouched nature. During the camp, we collected different kinds of leaves, studied them, and classified them according to their species. Through that experience, I realized how vast, diverse, and resilient the natural world is, especially plant life. It made me appreciate nature much more than before.",
  },
];

function StudentUsefulEndings({ endings }: { endings: readonly string[] }) {
  return (
    <section className="useful-endings student-useful-endings">
      <h4>Useful Ending Sentences</h4>
      <ul>{endings.map((ending) => <li key={ending}>{ending}</li>)}</ul>
    </section>
  );
}

function EnvironmentSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "environment-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 1 – Environment</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {environmentSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ADVANCED SAMPLE</span><p>{item.advanced}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const languageLearningSpeaking = [
  {
    question: "Tell me about a time when you successfully communicated in another language.",
    process: "Situation → Who I spoke with → What I did → Result → What I learned",
    clues: [
      "giving directions to a tourist",
      "ordering food at a restaurant abroad",
      "asking for help at an airport or station",
      "talking with an international student",
      "helping a foreign customer",
      "making a hotel reservation",
      "solving a misunderstanding",
      "having a short conversation with a neighbor or coworker",
    ],
    details: [
      { label: "When and where it happened", examples: ["A few months ago, …", "When I traveled to …", "One day at a train station, …"] },
      { label: "Who you spoke with", examples: ["I met a tourist who …", "I spoke with a hotel employee.", "A foreign customer asked me …"] },
      { label: "How you felt", examples: ["At first, I felt nervous.", "I was worried about making mistakes.", "I wasn’t confident about my pronunciation."] },
      { label: "What you did", examples: ["I stayed calm and used simple words.", "I spoke slowly and clearly.", "I used gestures when I didn’t know a word.", "I repeated or rephrased my explanation."] },
      { label: "The result", examples: ["The person understood me.", "We successfully solved the problem.", "The conversation went better than I expected."] },
    ],
    endings: [
      "This experience gave me more confidence in speaking English.",
      "It taught me that communication is more important than perfect grammar.",
      "After that experience, I became less afraid of making mistakes.",
      "I realized that even simple English can be useful in real-life situations.",
      "This experience motivated me to continue studying English.",
      "Although it was a short conversation, I felt proud of myself.",
    ],
    sample: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure whether I could explain the route clearly. However, I stayed calm and used simple words and gestures. I also spoke slowly and repeated the most important information. Fortunately, the tourist understood me and thanked me before leaving. Although it was only a short conversation, I felt proud of myself. This experience taught me that communication is more important than speaking perfect English, and it gave me more confidence to speak English in the future.",
    alternative: "A few months ago, I met a tourist who asked me for directions in English. At first, I was a little nervous because I wasn’t sure if I could explain clearly. However, I stayed calm and used simple English. The tourist understood me and thanked me before leaving. Even though it was a short conversation, it gave me much more confidence in my English-speaking ability.",
  },
  {
    question: "Describe a language-learning activity that you really enjoyed.",
    process: "Activity → When and where → What I did → Why I enjoyed it → What I learned",
    clues: [
      "watching movies or TV shows with English subtitles",
      "listening to English songs and studying the lyrics",
      "practicing conversation with a foreign friend",
      "playing an English vocabulary game",
      "participating in a group discussion",
      "reading an interesting English novel",
      "using a language-learning application",
      "acting out a short role-play with classmates",
    ],
    details: [
      { label: "What the activity was", examples: ["One activity I really enjoyed was …", "My favorite language-learning activity was …"] },
      { label: "When and where you did it", examples: ["I did this activity during an English class.", "I started doing it a few months ago.", "I usually did it at home after school."] },
      { label: "What you did", examples: ["I watched a short scene and repeated the dialogue.", "I learned new expressions from the lyrics.", "My classmates and I acted out different situations.", "I practiced speaking without reading a script."] },
      { label: "Why you enjoyed it", examples: ["It was entertaining and educational.", "It made learning feel less stressful.", "I could study expressions used in real conversations.", "It gave me many opportunities to practice speaking."] },
      { label: "What you learned", examples: ["I improved my pronunciation and listening skills.", "I became more comfortable speaking English.", "I learned useful everyday expressions.", "I remembered new words more easily."] },
    ],
    endings: [
      "This activity showed me that learning a language can be both useful and enjoyable.",
      "It helped me improve my English without feeling pressured.",
      "Because of this experience, I became more interested in learning English.",
      "It motivated me to practice English more regularly.",
      "I would definitely like to do this activity again.",
      "Overall, it was one of the most enjoyable and effective ways to study English.",
    ],
    sample: "One language-learning activity that I really enjoyed was watching English movies with subtitles. I started doing this at home a few months ago. While watching, I wrote down useful expressions and repeated some of the characters’ lines. I enjoyed this activity because it was entertaining and did not feel like traditional studying. It also helped me understand how native speakers use English in everyday conversations. As a result, I improved my listening skills and learned many natural expressions. Overall, this activity showed me that learning English can be both enjoyable and effective.",
    alternative: "One activity I really enjoy is watching TED Talks in English. I usually watch a short video and write down useful expressions that I hear. Then I try to use those expressions when I practice speaking. It doesn’t feel like studying because the topics are interesting, and I also learn about science, culture, and business at the same time.",
  },
];

function LanguageLearningSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "language-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 2 – Learning Languages</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {languageLearningSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section>
                    <h4>Useful Details to Include</h4>
                    <div className="useful-details-list">
                      {item.details.map((detail) => {
                        return (
                          <div className="useful-detail-row lesson-detail" key={detail.label}>
                            <strong>– {detail.label}</strong>
                            <ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
                <section className="sample-response advanced-response"><span>ALTERNATIVE SAMPLE</span><p>{item.alternative}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const technologySpeaking = [
  {
    question: "Tell me about a piece of technology that has made your daily life easier. How has it helped you?",
    process: "Technology → How I use it → Life before it → How it helps → Result",
    clues: [
      "a smartphone — schedule, communication, studying",
      "a navigation app — directions and travel",
      "a language-learning app — vocabulary and pronunciation",
      "online banking — payments and money transfers",
      "a tablet or laptop — schoolwork and documents",
      "a smartwatch — exercise and health tracking",
      "a video-call app — staying in touch with family",
      "a delivery app — ordering food or groceries",
    ],
    details: [
      { label: "What the technology is", examples: ["The piece of technology I use the most is my smartphone.", "One useful tool in my daily life is a navigation app."] },
      { label: "When and why you started using it", examples: ["I started using it a few years ago.", "I began using it because I needed a better way to manage my schedule."] },
      { label: "How you use it", examples: ["I use it to communicate with my family and organize my schedule.", "I often use vocabulary apps while I’m commuting."] },
      { label: "What life was like before", examples: ["Before I used it, I found it difficult to study consistently.", "I used to waste time looking for directions."] },
      { label: "How it has helped", examples: ["Now I can study whenever I have a few free minutes.", "It helps me finish everyday tasks much more quickly."] },
    ],
    endings: [
      "It has made my life much more convenient.",
      "It saves me a lot of time every day.",
      "I use it almost every day.",
      "I can’t imagine my life without it now.",
      "It has become an essential part of my daily routine.",
    ],
    sample: "The piece of technology I use the most is my smartphone. I use it to manage my schedule, communicate with my family, and even study English. For example, I often use vocabulary apps while I’m commuting. Before I started using these apps, I found it difficult to study consistently. Now I can review English for just a few minutes whenever I have free time, which has really helped me improve.",
  },
  {
    question: "Describe a time when technology helped you solve a problem.",
    process: "Problem → Technology used → What happened → Result → Feeling",
    clues: [
      "navigation app — got lost and found the right route",
      "translation app — translated a menu or sign",
      "online banking — remembered and paid a bill quickly",
      "video call — contacted someone for immediate help",
      "search engine — found instructions to fix something",
      "AI tool — received ideas or grammar suggestions",
      "weather app — avoided rain or changed plans",
      "delivery app — ordered food or groceries when unable to go out",
      "school app — checked homework or class announcements",
      "digital map — found a nearby hospital, store, or station",
    ],
    details: [
      { label: "What the problem was", examples: ["Last year, I was visiting a city I had never been to before.", "I got lost after taking the wrong train."] },
      { label: "What technology you used", examples: ["Fortunately, I opened a navigation app on my phone.", "I used a translation app to understand the sign."] },
      { label: "What you did", examples: ["I entered my destination and followed the route.", "I searched for instructions and followed them step by step."] },
      { label: "The result", examples: ["The app showed me exactly how to reach my destination.", "I solved the problem without wasting much time."] },
      { label: "How you felt", examples: ["I felt relieved and grateful.", "The experience reminded me how useful technology can be."] },
    ],
    endings: [
      "It saved me a lot of time.",
      "Without it, I would have been really stressed.",
      "It helped me solve the problem quickly.",
      "That experience showed me how useful technology can be.",
      "Since then, I have relied on it more often.",
    ],
    sample: "Last year, I was traveling to a city that I had never visited before. I got lost because I took the wrong train. Fortunately, I used a navigation app on my phone, and it showed me exactly how to get to my destination. Without it, I probably would have wasted a lot of time. That experience reminded me how useful technology can be in everyday life.",
  },
];

function TechnologySpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "technology-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 3 – Technology</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {technologySpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const multiculturalismSpeaking = [
  {
    question: "Tell me about a time when you met someone from a different culture.",
    process: "When and where → Who I met → What we talked about → What surprised me → What I learned",
    clues: [
      "an international student at school",
      "a traveler at a café or tourist attraction",
      "a coworker or neighbor from another country",
      "a host family during a trip abroad",
      "a participant in an international event",
      "someone I met through a language exchange",
      "a foreign customer at work",
      "a teammate in a sports club or online community",
    ],
    details: [
      { label: "When and where it happened", examples: ["When I was traveling, …", "A few months ago at school, …", "One day at a café, …"] },
      { label: "Who you met", examples: ["I met a college student from Canada.", "I spoke with an international student.", "I met someone who had recently moved to Japan."] },
      { label: "How the conversation started", examples: ["We were both waiting for our drinks.", "I offered to help with directions.", "We started talking during a group activity."] },
      { label: "What you talked about", examples: ["We discussed food, school life, and family traditions.", "We compared our education systems.", "We talked about holidays in our countries."] },
      { label: "What surprised or interested you", examples: ["The conversation was more open than I expected.", "I learned that we had many interests in common.", "I was interested in the differences between our daily routines."] },
      { label: "What you learned", examples: ["People from different backgrounds can still have a lot in common.", "I became more open-minded.", "The experience made me more curious about other cultures."] },
    ],
    endings: [
      "The experience helped me understand another culture better.",
      "It showed me that people from different backgrounds often have many things in common.",
      "After that conversation, I became more interested in meeting people from other countries.",
      "It taught me to be more open-minded.",
    ],
    sample: "When I was traveling, I met a college student from Canada at a café. We started talking because we were both waiting for our drinks. We discussed our cultures, food, and education systems. I was surprised by how open and friendly the conversation was. It helped me realize that even though people come from different backgrounds, we often have many things in common.",
  },
  {
    question: "Describe an experience when you tried food from another culture.",
    process: "Food and place → Who I was with → First impression → Taste or preparation → What happened next",
    clues: [
      "Vietnamese rice noodles at a local restaurant",
      "Indian curry with unfamiliar spices",
      "Mexican tacos at a cultural festival",
      "Korean food prepared by a friend",
      "Japanese food during a trip",
      "a traditional dessert from another country",
      "food cooked by a host family",
      "a new dish recommended by a restaurant owner",
    ],
    details: [
      { label: "What food you tried", examples: ["I tried Vietnamese rice noodles for the first time.", "A friend introduced me to a traditional dish.", "I ordered a meal that I had never eaten before."] },
      { label: "When and where you tried it", examples: ["I tried it at a local restaurant.", "It happened during a cultural festival.", "I ate it while traveling with my family."] },
      { label: "Who you were with", examples: ["I was with a group of friends.", "My host family prepared it for me.", "A friend from another country recommended it."] },
      { label: "How you felt at first", examples: ["I wasn’t sure whether I would like it.", "The ingredients looked unfamiliar.", "I was excited but a little nervous."] },
      { label: "What it tasted like", examples: ["The broth was rich and flavorful.", "It was spicier than I expected.", "The texture and fresh ingredients made it delicious."] },
      { label: "What you learned or did later", examples: ["The owner explained how the dish was prepared.", "I learned more about the culture behind the food.", "Since then, I have enjoyed trying unfamiliar dishes."] },
    ],
    endings: [
      "The experience made me more willing to try unfamiliar food.",
      "I learned that food is an enjoyable way to understand another culture.",
      "Since then, I have tried foods from many different countries.",
      "It became one of my favorite dishes.",
    ],
    sample: "The first time I tried Vietnamese rice noodles was with my friends at a local restaurant. I had never eaten this kind of dish before, so I wasn’t sure if I would like it. Surprisingly, it was delicious. The broth was rich and flavorful, and the noodles were soft and fresh. The owner even explained how the dish was prepared, which made the experience even more interesting. Since then, I’ve enjoyed trying foods from different cultures whenever I have the opportunity.",
  },
];

function MulticulturalismSpeakingMaterial({ teacher }: { teacher: boolean }) {
  return (
    <section className={`full-material speaking-material ${teacher ? "teacher-speaking" : "student-speaking"}`} id={teacher ? "multiculturalism-teacher-source" : "selected-material"}>
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 4 – Multiculturalism</h2>
          <p className="material-version">{teacher ? "Teacher’s Source" : "Student Questions"}</p>
        </div>
        <button onClick={() => printSpeaking(teacher ? "teacher" : "student")}>Print {teacher ? "teacher’s source" : "student sheet"}</button>
      </div>

      <div className="speaking-question-stack">
        {multiculturalismSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.question}>
            <span className="speaking-number">QUESTION {index + 1}</span>
            <h3>{item.question}</h3>
            {!teacher && <><div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} /><StudentUsefulEndings endings={item.endings} /></>}
            {teacher && (
              <div className="teacher-speaking-content">
                <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
                <div className="teacher-speaking-grid">
                  <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                  <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
                </div>
                <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
                <section className="sample-response"><span>SAMPLE ANSWER</span><p>{item.sample}</p></section>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

const preferenceSpeaking = [
  {
    topic: "Environment",
    question: "Some people prefer spending their free time in nature, while others prefer spending it in the city. Which do you prefer, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Nature — fresh air, quiet surroundings, hiking, beautiful scenery",
      "Nature — less stress, exercise, time away from screens",
      "City — restaurants, shopping, museums, entertainment",
      "City — convenient transportation, meeting friends, many choices",
    ],
    details: [
      { label: "State your preference", examples: ["I prefer spending my free time in nature.", "I would rather spend my free time in the city."] },
      { label: "Give your main reason", examples: ["Nature helps me relax after a busy week.", "The city gives me more activities to choose from."] },
      { label: "Add a personal example", examples: ["Last weekend, I went hiking with my family.", "For example, I often meet my friends downtown."] },
      { label: "Explain the result", examples: ["I returned home feeling calm and refreshed.", "We can eat, shop, and visit a museum in one afternoon."] },
    ],
    endings: [
      "That’s why spending time in nature is more enjoyable for me.",
      "For these reasons, I would rather spend my free time in the city.",
      "It helps me relax and return to my daily routine feeling refreshed.",
      "Overall, this choice fits my personality and lifestyle better.",
    ],
    intermediate: "I prefer spending my free time in nature because it helps me relax. For example, I sometimes go hiking with my family on weekends. The fresh air and quiet surroundings help me forget about school and other worries. Afterward, I usually feel healthier and more refreshed. That’s why spending time in nature is more enjoyable for me.",
    natural: "Personally, I’d choose nature over the city. City life can be busy and crowded, while natural places like mountains, forests, and even rural areas are peaceful and relaxing. I often go hiking in the mountains. As soon as I enter a forest and hear birds singing and streams flowing, I can leave the stress of city life behind. Spending time in nature helps me feel refreshed and gives me new energy. So, whenever I have free time, nature is definitely my first choice.",
  },
  {
    topic: "Technology",
    question: "Some people like trying the newest technology as soon as it becomes available, while others prefer waiting until it has been widely tested. Which are you more like, and why?",
    process: "My preference → Main reason → Personal example → Result",
    clues: [
      "Try it early — enjoy new features, save time, learn new tools quickly",
      "Try it early — useful for work or study, exciting to explore",
      "Wait — avoid technical problems, high prices, and disappointing products",
      "Wait — read reviews, compare choices, buy a more reliable version",
    ],
    details: [
      { label: "State your preference", examples: ["I like trying new technology right away.", "I prefer waiting until a product has been widely tested."] },
      { label: "Give your main reason", examples: ["New tools can make my work faster.", "Waiting helps me avoid technical problems and high prices."] },
      { label: "Add a personal example", examples: ["I bought a new device as soon as it was released.", "I once waited several months before buying a new phone."] },
      { label: "Explain the result", examples: ["I learned useful features before most people.", "I read reviews and chose a more reliable model."] },
    ],
    endings: [
      "That’s why I enjoy trying new technology as soon as possible.",
      "For these reasons, I prefer to wait until a product has been tested.",
      "This approach helps me make a smarter and more reliable choice.",
      "Overall, it is the most practical choice for me.",
    ],
    intermediate: "I prefer waiting until new technology has been widely tested. New products are often expensive and may have technical problems. For example, I once waited several months before buying a new phone. During that time, I read reviews and found a more reliable model at a lower price. This approach helps me make a smarter choice.",
    natural: "I’m definitely the kind of person who waits before buying new technology. Brand-new devices can be exciting, but they’re often overpriced and sometimes come with problems that nobody has discovered yet. I usually give a product a few months, read real customer reviews, and see whether the price drops. That strategy helped me choose a much more reliable phone last year. So for me, waiting is simply the smarter and less stressful option.",
  },
];

function PreferenceSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking preference-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Student Page · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Choose one side and answer in about 45 seconds. Plan your reason and example, then finish with one useful ending sentence.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card preference-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
            <StudentUsefulEndings endings={item.endings} />
            <div className="speaking-writing-lines" aria-label={`Planning space for question ${index + 1}`} />
          </article>
        ))}
      </div>
    </section>
  );
}

function PreferenceSpeakingTeacherMaterial() {
  return (
    <section className="full-material speaking-material teacher-speaking" id="preference-teacher-source">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · INTERMEDIATE</span>
          <h2>TOEFL Speaking Lesson 5 – Preference Questions</h2>
          <p className="material-version">Teacher’s Source · Environment &amp; Technology</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s source</button>
      </div>
      <p className="instructions">Each question follows the Lesson 1 teacher format with a response process, useful clues, useful details, ending sentences, an intermediate model, and a natural-flow model.</p>
      <div className="speaking-question-stack">
        {preferenceSpeaking.map((item, index) => (
          <article className="speaking-question-card" key={item.topic}>
            <span className="speaking-number">QUESTION {index + 1} · {item.topic.toUpperCase()}</span>
            <h3>{item.question}</h3>
            <div className="teacher-speaking-content">
              <section className="response-process"><span>RESPONSE PROCESS</span><p>{item.process}</p></section>
              <div className="teacher-speaking-grid">
                <section><h4>Useful Clues</h4><ul className="hyphen-clue-list">{item.clues.map((clue) => <li key={clue}>{clue}</li>)}</ul></section>
                <section><h4>Useful Details to Include</h4><div className="useful-details-list">{item.details.map((detail) => <div className="useful-detail-row lesson-detail" key={detail.label}><strong>– {detail.label}</strong><ul>{detail.examples.map((example) => <li key={example}>{example}</li>)}</ul></div>)}</div></section>
              </div>
              <section className="useful-endings"><h4>Useful Ending Sentences</h4><ul>{item.endings.map((ending) => <li key={ending}>{ending}</li>)}</ul></section>
              <section className="sample-response"><span>INTERMEDIATE SAMPLE</span><p>{item.intermediate}</p></section>
              <section className="sample-response advanced-response"><span>NATURAL FLOW</span><p>{item.natural}</p></section>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingMaterial() {
  return (
    <section className="full-material speaking-material student-speaking abstract-speaking" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · UPPER INTERMEDIATE</span>
          <h2>Lesson 1 – Question 3: Abstract Questions</h2>
          <p className="material-version">Student Page · Complete Template &amp; Example</p>
        </div>
        <button onClick={() => printSpeaking("student")}>Print student page</button>
      </div>
      <p className="instructions">Use this flexible structure to give a clear 45-second opinion. Replace the words in brackets with your own ideas.</p>

      <section className="abstract-template">
        <div className="abstract-section-heading">
          <span>RESPONSE STRUCTURE</span>
          <h3>Build Your Answer in Four Steps</h3>
        </div>
        <ol className="abstract-step-list">
          <li><strong>Opinion and Reason</strong><p>Personally, I believe <b>[main idea]</b> because <b>[reason]</b>.<br /><em>OR</em><br />I believe <b>[main idea]</b>. The main reason is that <b>[reason]</b>.</p></li>
          <li><strong>Develop your idea</strong><p>To be specific, <b>[explanation]</b>.<br /><em>OR</em><br />When people <b>[situation or action]</b>, they can <b>[positive result]</b>.</p></li>
          <li><strong>Give an example</strong><p>For example, <b>[person or group]</b> may <b>[specific situation]</b>. In this case, <b>[explain what happens]</b>.</p></li>
          <li><strong>Finish your answer</strong><p>That’s why I believe <b>[repeat your main idea naturally]</b>.</p></li>
        </ol>
      </section>

      <section className="abstract-complete-template">
        <span>COMPLETE TEMPLATE</span>
        <p>Personally, I believe <strong>[main idea]</strong> because <strong>[reason]</strong>. <em>OR</em> I believe <strong>[main idea]</strong>. The main reason is that <strong>[reason]</strong>. To be specific, <strong>[explanation]</strong>. <em>OR</em> When people <strong>[action or situation]</strong>, they can <strong>[result]</strong>. For example, <strong>[give a specific example]</strong>. In this case, <strong>[explain how the example supports your opinion]</strong>. That’s why I believe <strong>[repeat your main idea naturally]</strong>.</p>
      </section>

      <section className="abstract-example">
        <div className="abstract-question-box">
          <span>EXAMPLE QUESTION</span>
          <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
        </div>
        <div className="abstract-answer-box">
          <span>MODEL ANSWER</span>
          <p>Personally, I believe that dress codes are necessary because they help create a respectful and professional environment. To be specific, in certain places, inappropriate clothing can be seen as disrespectful. For example, people usually wear black clothing at funerals to express respect and sadness, while colorful clothing may appear rude. Also, if employees wear casual clothes in a shop, customers may not be able to tell who the employees are. Dress codes do not need to be overly strict, but reasonable guidelines can help everyone understand what is appropriate. That’s why I believe dress codes are useful in schools and workplaces.</p>
        </div>
      </section>
    </section>
  );
}

function UpperIntermediateAbstractSpeakingTeacherMaterial() {
  const dressCodeClues = [
    "Clear clothing rules create a respectful and professional environment.",
    "Dress codes can prevent distracting or inappropriate clothing.",
    "Uniform standards may reduce pressure to buy expensive or fashionable clothes.",
    "Customers may trust employees more when they look neat and professional.",
    "Reasonable guidelines help everyone understand what is appropriate.",
  ];
  const clothingFreedomClues = [
    "Clothing allows people to express their personality, culture, and identity.",
    "People can choose comfortable clothes that help them work or study effectively.",
    "Strict rules may be unfair to people with different cultural or religious needs.",
    "Most people can judge what is appropriate without detailed restrictions.",
    "Flexible guidelines allow individuality while still requiring respectful clothing.",
  ];

  return (
    <section className="full-material speaking-material teacher-speaking abstract-speaking" id="abstract-teacher-resource">
      <div className="material-title-row">
        <div>
          <span>TOEFL SPEAKING · UPPER INTERMEDIATE</span>
          <h2>Lesson 1 – Question 3: Abstract Questions</h2>
          <p className="material-version">Teacher’s Resource · Dress Codes</p>
        </div>
        <button onClick={() => printSpeaking("teacher")}>Print teacher’s resource</button>
      </div>
      <p className="instructions">Help students choose one position, select one main reason, and support it with a specific example.</p>

      <section className="abstract-question-box">
        <span>EXAMPLE QUESTION</span>
        <h3>Some schools and companies have dress codes to make sure people are dressed appropriately. Do you think dress codes are necessary, or should people be free to choose their own clothing? Why?</h3>
      </section>

      <div className="teacher-speaking-grid abstract-clue-grid">
        <section>
          <h4>Clues for Dress Codes</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{dressCodeClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
        <section>
          <h4>Clues for Clothing Freedom</h4>
          <p>Students can talk about:</p>
          <ul className="hyphen-clue-list">{clothingFreedomClues.map((clue) => <li key={clue}>{clue}</li>)}</ul>
        </section>
      </div>
    </section>
  );
}

function AgreementLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=agreement-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".agreement-one-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page agreement-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Discussion and Practice · Topics 1–10</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <p className="instructions">Read each student’s opinion. Then write a short response agreeing with the student and adding your own explanation and example.</p>

        <section className="agreement-basic-structure">
          <span>BASIC STRUCTURE</span>
          <h3>Agreement + Explanation + Example + Result</h3>
          <p>I agree with <strong>[Name]</strong>’s idea because <strong>[reason]</strong>. <strong>To be specific / To explain,</strong> [explanation]. <strong>For example,</strong> [specific example]. <strong>As a result / For this reason,</strong> [result or conclusion].</p>
        </section>

        <div className="agreement-topic-grid">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-topic-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page agreement-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION · BASIC</span><h2>Agreement 1</h2><p className="material-version">Topics 1–10 &amp; Sample Essays</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <p className="instructions">Each model follows the basic structure: agreement, explanation, example, and result.</p>
        <div className="agreement-teacher-list">
          {agreementLessonTopics.map((item, index) => (
            <article className="agreement-teacher-card" key={item.topic}>
              <span>TOPIC {index + 1}</span>
              <h3>{item.topic}</h3>
              <div className="agreement-speaker"><b>{item.name}</b><p>{item.opinion}</p></div>
              <div className="agreement-sample"><b>SAMPLE ESSAY</b><p>{item.sample}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

const basicDiscussionTemplates = [
  {
    title: "Direct Answer",
    text: "I think [answer to the question]. This is because [reason]. For example, [specific example]. [Explain the example in more detail.] As a result, [result or impact].",
  },
  {
    title: "Agreement + Additional Idea",
    text: "I believe [answer to the professor’s question]. I agree with [Name]’s point that [related idea from the discussion]. I would add that [your own explanation]. For example, [specific example with supporting details]. As a result, [result or impact connected to your main point].",
  },
  {
    title: "Agree and explain why",
    text: "I agree with [Name] that [main point]. This is because [your reason]. For example, [specific example]. [Explain how the example supports the point.] Therefore, [conclusion connected to the question].",
  },
  {
    title: "Develop one part of a classmate’s idea",
    text: "[Name] makes a good point about [idea]. In particular, [specific aspect you want to focus on]. For example, [specific situation]. In this situation, [explain what happens]. This shows how [connection to the professor’s question].",
  },
  {
    title: "Start with a situation",
    text: "When [situation], people often [problem or change]. For example, [specific example]. This can lead to [result]. For this reason, I believe [answer to the professor’s question].",
  },
  {
    title: "Start with a hook",
    text: "[A short observation or situation related to the topic.] I believe [answer to the professor’s question]. This is because [reason]. For example, [specific example and supporting details]. As a result, [result or impact].",
  },
];

function BasicDiscussionTemplatesMaterial() {
  return (
    <section className="full-material writing-material discussion-student-page basic-discussion-templates template-print-safe" id="selected-material">
      <div className="material-title-row">
        <div><span>TOEFL ACADEMIC DISCUSSION</span><h2>template</h2></div>
        <button onClick={() => printDiscussionWriting("student")}>Print templates</button>
      </div>
      <p className="instructions">Replace the bracketed text with your own ideas and examples.</p>
      {basicDiscussionTemplates.map((template, index) => (
        <section className="basic-template-item incorporating-note-section" key={template.title} data-template={index + 1}>
          <h3>{index + 1}. {template.title}</h3>
          <p>{template.text.split(/(\[[^\]]+\])/).map((part, partIndex) => part.startsWith("[") ? <span key={partIndex}>{part}</span> : <strong key={partIndex}>{part}</strong>)}</p>
        </section>
      ))}
    </section>
  );
}

function IncorporatingWritingMaterial() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-class-note");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <section className="full-material writing-material discussion-student-page incorporating-class-note" id="selected-material">
      <div className="material-title-row">
        <div><span>CLASS NOTE · TOEFL DISCUSSION WRITING</span><h2>Incorporating</h2></div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the class note text">{pageCopied ? "✓ Note copied!" : "⧉ Copy class note"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print class note</button>
        </div>
      </div>
      <p className="instructions"><strong>Goal:</strong> Create one connected argument by acknowledging an opposing idea, defending the stronger position, and explaining why it is stronger.</p>
      <section className="discussion-professor incorporating-topic"><span>TOPIC</span><p><strong>Should schools teach environmental education?</strong></p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article><span>BENJAMIN</span><p>Schools should teach environmental education because students need to understand problems such as climate change and pollution.</p></article>
        <article><span>EMMA</span><p>Schools should focus on core subjects because students already have too many classes.</p></article>
      </div>

      <section className="incorporating-structure-page incorporating-structure-one">
        <div className="incorporating-structure-heading"><span>STRUCTURE 1</span><h3>Agreement + Counterargument with “However”</h3><p>Use a clear, direct structure before moving to a more developed response.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · CONCEPT</span><h3>Do not write two separate opinions</h3>
          <div className="incorporating-concept-flow">
            <article><b>Agreement only</b><p>“Benjamin is right.”</p></article>
            <article><b>Counterargument only</b><p>“Emma is wrong.”</p></article>
            <article className="connected-argument"><b>One connected argument</b><p>“Benjamin’s idea is stronger even though Emma has a reasonable point.”</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-attitude">
          <span>STEP 2 · ATTITUDE</span><h3>Acknowledge the concern and offer a solution</h3>
          <p><strong>Emma’s concern is reasonable, but the problem can be solved by incorporating environmental education into existing subjects.</strong></p>
          <p>The goal is not simply to say that the opposing opinion is wrong. Acknowledge the concern, then provide a practical solution.</p>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 3 · TEMPLATE 1</span><h3>Use the direct incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 1</b>
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>INCORPORATED RESPONSE</span><p>I agree with Benjamin’s idea because students need to learn how to protect the planet. Nowadays, we often see news about global warming, excessive waste, the destruction of animals’ habitats, and animal extinction. These have become serious issues throughout the world. Emma mentions that students already have too many classes and that schools do not need to create a new subject. However, environmental topics can be included in existing science classes. Therefore, students can learn how to protect the environment without adding another class.</p></article>

        <section className="incorporating-note-section incorporating-side-clues">
          <span>OTHER CLUES</span><h3>Ideas for each side</h3>
          <div className="discussion-viewpoints">
            <article><span>BENJAMIN’S SIDE</span><ul><li>Students should understand climate change and global warming.</li><li>Excessive waste and pollution damage the planet.</li><li>Habitat destruction can lead to animal extinction.</li><li>Students can learn practical habits such as recycling and saving energy.</li></ul></article>
            <article><span>EMMA’S SIDE</span><ul><li>Students already have crowded class schedules.</li><li>Schools need to give enough time to core subjects.</li><li>A new subject could create more homework and pressure.</li><li>Environmental topics can be taught in existing science classes.</li></ul></article>
          </div>
        </section>
      </section>

      <section className="incorporating-structure-page incorporating-structure-two">
        <div className="incorporating-structure-heading"><span>STRUCTURE 2</span><h3>A More Developed Incorporated Response</h3><p>Connect the opposing view with “although,” evaluate it, and support your position with a specific example.</p></div>

        <section className="incorporating-note-section">
          <span>STEP 1 · COMBINE WITH “ALTHOUGH”</span><h3>Connect the two positions in one sentence</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Combine the ideas</b><p>Although Emma argues that students already have too many classes, I agree with Benjamin because environmental education has an important long-term benefit.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 2 · ADD EVALUATION</span><h3>Explain why your position is stronger</h3>
          <div className="incorporating-evaluation-box">
            <h4>Ways to evaluate the stronger position</h4>
            <div className="evaluation-tags"><span>benefits more people</span><span>has a greater long-term impact</span><span>solves the main problem</span><span>is more practical</span><span>is less expensive</span><span>provides equal opportunities</span></div>
            <p><strong>Evaluation example:</strong> Benjamin’s idea would have a greater long-term impact because environmentally responsible habits can continue throughout adulthood.</p>
          </div>
        </section>

        <section className="incorporating-note-section">
          <span>STEP 3 · ADD ONE SPECIFIC EXAMPLE</span><h3>Show how the idea could work</h3>
          <div className="incorporating-process-grid structure-two-process">
            <article><b>Specific example</b><p>For example, students could learn in science class how reducing plastic use helps protect oceans and wildlife.</p></article>
          </div>
        </section>

        <section className="incorporating-note-section incorporating-template">
          <span>STEP 4 · TEMPLATE 2</span><h3>Use the developed incorporated-response structure</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <b>Template 2</b>
              <p>I agree with <strong>[Name]</strong> because <strong>[reason or explanation]</strong>. For example, <strong>[specific example]</strong>. Although <strong>[Other Name]</strong> raises a valid point that <strong>[opposing idea]</strong>, I still believe <strong>[your evaluation]</strong> because <strong>[counterargument]</strong>. For example, <strong>[specific example]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <article className="writing-sample incorporating-single-model"><span>SAMPLE ESSAY · STANDARD VERSION</span><p>I agree with Benjamin that schools should teach environmental education because students need to understand how their actions affect the planet. Although Emma raises a valid point that students already have busy schedules, environmental education does not necessarily require a separate class. Schools could include topics such as recycling, climate change, and energy conservation in science or social studies lessons. For example, students could learn how reducing plastic use helps protect oceans and wildlife. Therefore, schools can teach environmental responsibility without placing too much additional pressure on students.</p></article>

        <section className="incorporating-note-section incorporating-expressions">
          <span>USEFUL EXPRESSIONS</span><h3>Language for incorporation and evaluation</h3>
          <div className="teacher-expression-grid">
            <article><h4>To acknowledge the other side</h4><ul><li>_____ raises a valid point that …</li><li>_____ is right to point out that …</li><li>I understand _____’s concern that …</li><li>Although _____ argues that …</li><li>While _____’s idea may be helpful, …</li></ul></article>
            <article><h4>To defend the stronger position</h4><ul><li>However, this overlooks the fact that …</li><li>Nevertheless, I believe _____’s idea is more practical because …</li><li>Even so, _____ would have a greater impact because …</li><li>This benefit is limited because …</li><li>In contrast, _____ would benefit a wider range of students.</li></ul></article>
          </div>
        </section>
      </section>
    </section>
  );
}

function IncorporatingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const text = `INCORPORATING – LESSON 1
TOEFL Academic Discussion · Intermediate

TOPIC: Should Employees Be Allowed to Work from Home?

PROFESSOR
Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. Should employees be allowed to work from home? Why or why not?

BENJAMIN
I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.

EMMA
I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.

TEMPLATE 1

I agree with [Name]’s idea. This is because [reason and explanation]. For example, [specific example]. [Other Name] mentions / argues that [opposing idea]. However, [counterargument – solution]. Therefore, [conclusion].

STUDENT SAMPLE ESSAY · TEMPLATE 1

I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.`;
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-one-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 1 (Template 1)</h2><p className="material-version">Should Employees Be Allowed to Work from Home?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Many companies now allow employees to work from home. Some people believe remote work improves employees’ lives, while others think working in an office is more effective. <strong>Should employees be allowed to work from home? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think employees should be allowed to work from home because they can save commuting time and have more flexible schedules. As a result, they may feel less stressed and become more productive.</p></article>
          <article><span>EMMA</span><p>I believe employees should work in an office because face-to-face communication makes teamwork easier. Employees can share ideas, solve problems quickly, and build stronger relationships with their coworkers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because remote work can reduce commuting stress and help employees manage their time more efficiently. For example, I used to spend three hours commuting each day, and rush-hour trains were especially crowded. I always felt tired and could not do other things, such as exercise or even make a doctor’s appointment. After my company began allowing employees to work remotely three days a week, my work-life balance improved greatly. Emma mentions that face-to-face communication makes teamwork easier. However, employees can still communicate effectively through video meetings and online collaboration tools. Therefore, remote work can help employees achieve a better work-life balance and become more productive.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-one-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 1 (Template 1)</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · WORK FROM HOME</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Employees can save money on transportation, meals, and work clothes.</li>
              <li>Flexible schedules can make it easier to manage childcare or family responsibilities.</li>
              <li>A quiet home environment may help some employees concentrate better.</li>
              <li>Better work-life balance can reduce stress and prevent burnout.</li>
              <li>Companies can hire talented employees who live far from the office.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · WORK IN AN OFFICE</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Face-to-face discussions can reduce misunderstandings.</li>
              <li>Teams can brainstorm ideas and solve urgent problems more quickly.</li>
              <li>New employees can receive training and guidance more easily.</li>
              <li>Regular office contact can strengthen trust and company culture.</li>
              <li>Some employees may feel isolated or become distracted at home.</li>
            </ul>
          </article>
        </div>

      </section>
    </>
  );
}

function IncorporatingLesson2Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-two-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-two-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 2 (Template 1)</h2><p className="material-version">Should Public Transportation Be Free?</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Some cities are considering making buses and trains free for everyone. Supporters believe this would benefit residents and reduce traffic, while others worry about the cost. <strong>Should public transportation be free? Why or why not?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think public transportation should be free because it would help people save money and encourage them to drive less. This could reduce traffic congestion and air pollution in cities.</p></article>
          <article><span>EMMA</span><p>I do not think public transportation should be completely free because operating buses and trains is expensive. Without ticket income, the government might have to raise taxes or reduce the quality of transportation services.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid">
            <article className="discussion-complete-template">
              <p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p>
            </article>
          </div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea. This is because free public transportation would help people save money and reduce the number of cars on the road. For example, more workers might take buses or trains instead of driving to work, which could decrease traffic congestion and air pollution. Emma mentions that operating public transportation is expensive and that the government might have to raise taxes. However, cities could cover some of the cost by charging tourists or using money collected from parking fees. Therefore, making public transportation free for local residents could create cleaner and less crowded cities.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-two-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 2 (Template 1)</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>

        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article>
            <span>BENJAMIN · FREE PUBLIC TRANSPORTATION</span>
            <h3>Other Clues for Benjamin’s Side</h3>
            <ul>
              <li>Low-income residents, students, and older adults could travel more easily.</li>
              <li>Families could spend less money on fuel, parking, and transportation fares.</li>
              <li>Fewer private cars could reduce traffic congestion during rush hour.</li>
              <li>Lower vehicle emissions could improve air quality in crowded cities.</li>
              <li>Better access to transportation could help people reach jobs, schools, and hospitals.</li>
            </ul>
          </article>
          <article>
            <span>EMMA · KEEP TICKET FARES</span>
            <h3>Other Clues for Emma’s Side</h3>
            <ul>
              <li>Ticket income helps pay for fuel, maintenance, and employees’ salaries.</li>
              <li>The government might have to raise taxes to replace lost fare revenue.</li>
              <li>Free services could become overcrowded, especially during rush hour.</li>
              <li>A lack of funding could lead to fewer routes or less frequent service.</li>
              <li>Discounted fares for residents in need may be fairer than free transportation for everyone.</li>
            </ul>
          </article>
        </div>
      </section>
    </>
  );
}

function IncorporatingLesson3Material() {
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=incorporating-lesson-3#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".incorporating-lesson-three-student");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };

  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-three-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 3 (Template 1)</h2><p className="material-version">Improving the Education System</p></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>Over the next few weeks, we are going to explore ways to improve the education system. <strong>Which measure is more important for improving the quality of education: providing more training opportunities for existing teachers or hiring more teachers? Why?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>BENJAMIN</span><p>I think schools should hire more teachers because smaller classes allow teachers to give students more individual attention. As a result, students can receive better support and improve their academic performance.</p></article>
          <article><span>EMMA</span><p>I believe providing more training opportunities for current teachers is more important. With better training, teachers can learn new teaching methods and manage their classrooms more effectively, improving learning without hiring many new teachers.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Benjamin’s idea because hiring more teachers can reduce class sizes and allow students to receive more individual attention. In other words, a teacher with fewer students can spend more time explaining difficult concepts and giving personal feedback. For example, there are only 20 students in my math class. Mrs. Wilson, my math teacher, not only checks how we solve problems but also leaves detailed feedback on our work. Emma argues that current teachers should receive more training. However, even well-trained teachers cannot effectively help every student if their classes are too large. Therefore, hiring more teachers is a better solution for improving the quality of education.</p>
        </section>
      </section>

      <section className="full-material writing-material discussion-samples-page incorporating-lesson-three-homework">
        <div className="material-title-row">
          <div><span>HOMEWORK PAGE · TOEFL ACADEMIC DISCUSSION</span><h2 className="lesson-three-homework-title">Lesson 3 (Template 1) Homework</h2><p className="material-version">Should the Government Regulate Social Media?</p></div>
          <button onClick={() => printDiscussionWriting("samples")}>Print homework page</button>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>In the next few weeks, we will examine the positive and negative impacts of social media on society. We use it to communicate with others and get information on various topics. However, we have also seen how it can be used to spread misinformation. Before our next lecture, I would like you to discuss the following question: <strong>Should the government have a role in regulating social media platforms, or should users have complete freedom of speech?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>TIM</span><p>Social media users should have freedom of speech in all circumstances. Social media is a great tool for sharing ideas and seeing how other people think, even when their opinions are different from our own. Instead of imposing regulations, the government should use social media as a platform to understand the unfiltered opinions of citizens.</p></article>
          <article><span>LAYLA</span><p>I disagree with Tim. First, it can be hard to tell the difference between what is real and what is fake on social media. Second, there is a great deal of harassment and cyberbullying, but these behaviors often have no consequences. I think some level of government regulation is needed to protect people from misinformation and cyberbullying.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Use the Lesson 3 Structure</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="homework-response-area">
          <span>WRITE YOUR RESPONSE</span>
          <div className="homework-response-lines" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} />)}</div>
        </section>

        <div className="student-print-footer lesson-three-homework-print-footer">
          <button className="lesson-three-homework-print-button" onClick={() => printDiscussionWriting("samples")} aria-label="Print Incorporating Lesson 3 homework page">🖨 Print Lesson 3 Homework Page</button>
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-three-teacher">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 3 (Template 1)</h2><p className="material-version">Other Clues for Each Side</p></div>
          <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article><span>BENJAMIN · HIRE MORE TEACHERS</span><h3>Benjamin Side</h3><ul><li>reduce class size</li><li>give individual attention</li><li>monitor students more closely</li><li>improve classroom discipline</li><li>increase student participation</li><li>improve academic performance</li></ul></article>
          <article><span>EMMA · PROVIDE MORE TRAINING</span><h3>Emma Side</h3><ul><li>learn new teaching methods</li><li>improve classroom management</li><li>use technology effectively</li><li>stay updated with educational trends</li><li>improve teaching quality</li><li>cost-effective in the long term</li></ul></article>
        </div>
        <section className="writing-sample incorporating-lesson-sample">
          <span>ORIGINAL MODEL ESSAY</span>
          <p>In my opinion, employing additional teachers should be prioritized over training to upgrade the education system. The main reason is that it would lead to reduced class sizes and alleviate the workload of each teacher. This would allow teachers to focus on improving the overall quality of education instead of becoming overwhelmed and fatigued, which can adversely affect student learning outcomes.</p>
          <p>Moreover, reducing class sizes can also optimize classroom management and discipline. With fewer students to supervise, teachers can more easily monitor student behavior and intervene in problematic situations.</p>
          <p>For example, research has shown that teachers with smaller classes are better able to provide individual attention to each student, which has been demonstrated to yield elevated academic performance. This is a natural consequence of students taking part in more engaging lessons within smaller-sized classes.</p>
        </section>
      </section>
    </>
  );
}

function IncorporatingLesson4Material() {
  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-four-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 4 (Template 1)</h2><p className="material-version">Should the Government Regulate Social Media?</p></div>
          <div className="material-actions lesson-four-print-actions">
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>In the next few weeks, we will examine the positive and negative impacts of social media on society. We use it to communicate with others and get information on various topics. However, we have also seen how it can be used to spread misinformation. Before our next lecture, I would like you to discuss the following question: <strong>Should the government have a role in regulating social media platforms, or should users have complete freedom of speech?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>TIM</span><p>Social media users should have freedom of speech in all circumstances. Social media is a great tool for sharing ideas and seeing how other people think, even when their opinions are different from our own. Instead of imposing regulations, the government should use social media as a platform to understand the unfiltered opinions of citizens.</p></article>
          <article><span>LAYLA</span><p>I disagree with Tim. First, it can be hard to tell the difference between what is real and what is fake on social media. Second, there is a great deal of harassment and cyberbullying, but these behaviors often have no consequences. I think some level of government regulation is needed to protect people from misinformation and cyberbullying.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Layla’s idea because some government regulation is necessary to protect users from misinformation. Recently, false information about immigration policies spread quickly through social media in Morocco. Misleading posts suggesting that Spain’s border was open encouraged many migrants to attempt dangerous crossings into Ceuta. As a result, more than 70 people died. If the government had detected and corrected this misinformation earlier, this kind of tragedy might have been prevented. Tim argues that users should have complete freedom of speech. However, freedom of speech should not allow people to deliberately spread harmful lies or threaten others. Therefore, reasonable regulation can protect users while still allowing people to share different opinions.</p>
        </section>
        <div className="student-print-footer">
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-four-teacher">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 4 (Template 1)</h2><p className="material-version">Other Clues for Each Side</p></div></div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article><span>TIM · FREEDOM OF SPEECH</span><h3>Tim’s Side</h3><ul><li>allow people to express unpopular opinions</li><li>encourage open discussion and the exchange of ideas</li><li>help the government understand citizens’ honest views</li><li>prevent political leaders from silencing criticism</li><li>let users decide which information they trust</li><li>require platforms, rather than governments, to set community rules</li></ul></article>
          <article><span>LAYLA · GOVERNMENT REGULATION</span><h3>Layla’s Side</h3><ul><li>limit deliberately false and dangerous information</li><li>protect children and vulnerable users</li><li>create consequences for harassment and cyberbullying</li><li>require platforms to remove threats and illegal content</li><li>make social media companies more accountable</li><li>use clear, limited rules to protect free expression</li></ul></article>
        </div>
        <section className="writing-sample incorporating-lesson-sample">
          <span>TEACHER MODEL ESSAY</span>
          <p>I agree with Tim’s idea because freedom of speech allows people to exchange a wide range of opinions and openly criticize those in power. For example, citizens can use social media to draw attention to problems that traditional news organizations may overlook. Layla argues that regulation is necessary because misinformation and cyberbullying can harm users. However, the government could misuse broad regulations to silence criticism, so social media companies should enforce clear rules against threats and harassment instead. Therefore, users should generally remain free to express their opinions while platforms address specific harmful behavior.</p>
        </section>
      </section>
    </>
  );
}

function IncorporatingLesson5Material() {
  return (
    <>
      <section className="full-material writing-material discussion-student-page incorporating-lesson-five-student" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 5 (Template 1)</h2><p className="material-version">Should Cities Charge Congestion Fees?</p></div>
          <div className="material-actions lesson-four-print-actions">
            <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
          </div>
        </div>

        <section className="discussion-professor incorporating-topic">
          <span>PROFESSOR</span>
          <p>In many major cities, traffic congestion has gotten worse over the years due to population growth, increased urbanization, and a rise in car ownership. In an attempt to solve this problem, some cities charge drivers a fee to enter certain areas during rush hour. Let’s discuss the following question: <strong>Do you agree that congestion fees should be charged as a way to reduce traffic volumes?</strong></p>
        </section>

        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          <article><span>JANE</span><p>I disagree with the idea of congestion fees because they may not be a practical solution in areas where alternative transportation options are limited. For example, a friend of mine works in a city where this policy is in place, and she has no other option but to pay the fee due to a lack of adequate public transportation.</p></article>
          <article><span>ANDREW</span><p>It is imperative to reduce traffic during rush hour, and charging congestion fees is a possible strategy. Roads are so congested during morning and evening commutes, and this drastically increases commute times, thereby lowering the overall quality of life. Furthermore, drivers are more likely to carpool or find alternative transportation methods so that they do not have to pay.</p></article>
        </div>

        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
          <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
        </section>

        <section className="writing-sample incorporating-lesson-sample">
          <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
          <p>I agree with Andrew’s idea because congestion fees can encourage drivers to use more efficient forms of transportation. For example, commuters who want to avoid the fee may carpool with coworkers or take a bus or train, which can reduce the number of cars on crowded roads. Jane argues that these fees are unfair in areas with limited public transportation. However, cities can use the money collected from congestion fees to improve bus and train services and provide better alternatives for commuters. Therefore, congestion fees can reduce traffic while also helping cities develop stronger public transportation systems.</p>
        </section>
        <div className="student-print-footer">
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </section>

      <section className="full-material writing-material discussion-teacher-page incorporating-lesson-five-teacher">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 5 (Template 1)</h2><p className="material-version">Other Clues for Each Side</p></div></div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          <article><span>JANE · AGAINST CONGESTION FEES</span><h3>Jane’s Side</h3><ul><li>unfair to people who must drive to work</li><li>place an extra burden on lower-income commuters</li><li>offer few alternatives where public transportation is limited</li><li>may move traffic to nearby neighborhoods</li><li>do not solve the underlying lack of transportation options</li><li>could hurt small businesses in fee-charging areas</li></ul></article>
          <article><span>ANDREW · SUPPORT CONGESTION FEES</span><h3>Andrew’s Side</h3><ul><li>reduce the number of cars during rush hour</li><li>encourage carpooling and public transportation</li><li>shorten commute times and improve quality of life</li><li>reduce air pollution and fuel consumption</li><li>raise money to improve buses and trains</li><li>make busy city centers safer for pedestrians and cyclists</li></ul></article>
        </div>
        <section className="writing-sample incorporating-lesson-sample">
          <span>TEACHER MODEL ESSAY</span>
          <p>I agree with Jane’s idea because congestion fees can unfairly affect commuters who have no realistic alternative to driving. For example, workers who live outside a city may need to drive because buses and trains do not reach their neighborhoods or operate during their working hours. Andrew argues that the fees encourage people to carpool or use other forms of transportation. However, cities should first expand reliable and affordable public transportation before charging people who must enter crowded areas by car. Therefore, congestion fees should be introduced only after practical alternatives are available to most commuters.</p>
        </section>
      </section>
    </>
  );
}

type IncorporatingLessonData = {
  lesson: number;
  slug: string;
  subtitle: string;
  professor: ReactNode;
  speakers: { name: string; text: string }[];
  studentSample: ReactNode;
  teacherSides: { label: string; heading: string; clues: string[] }[];
  teacherModel: ReactNode;
};

const laterIncorporatingLessons: Record<number, IncorporatingLessonData> = {
  6: {
    lesson: 6,
    slug: "six",
    subtitle: "Is Online Anonymity Helpful or Harmful?",
    professor: <>As we discussed in class, the internet has become an integral part of our lives, with over 5 billion active users worldwide. With the rise of online communication, anonymity has become an important but controversial topic. Let’s discuss the following question: <strong>Do you think anonymity is necessary for social progress, or does it mainly allow online harassment and the spread of hate speech?</strong></>,
    speakers: [
      { name: "ARJUN", text: "Anonymity is crucial for building a better society because it allows everyone’s voice to be heard. As human beings, we are inherently biased, no matter how hard we try not to be. When people’s identities remain hidden, every viewpoint carries equal weight and can be assessed without prejudice or discrimination." },
      { name: "LOUIS", text: "A major problem with anonymity is that it lets people hide behind their screens. They might say things online that they would never say in person, which is one reason cyberbullying has increased. Anonymity acts as a shield for toxic behavior and makes it difficult to identify and stop bullies." },
    ],
    studentSample: "I agree with Louis’s idea because online anonymity can make people feel less responsible for harmful behavior. For example, an anonymous user may repeatedly insult or threaten a classmate because the victim and the platform cannot easily identify the attacker. Arjun argues that anonymity allows people to express ideas without prejudice or discrimination. However, platforms can protect sensitive opinions by using private identity verification while keeping users’ real names hidden from the public. Therefore, online services can protect free expression without allowing complete anonymity to become a shield for harassment.",
    teacherSides: [
      { label: "ARJUN · SUPPORT ANONYMITY", heading: "Arjun’s Side", clues: ["protect whistleblowers and political critics", "allow people to discuss sensitive personal issues", "reduce prejudice based on identity", "give minority viewpoints a safer platform", "encourage honest participation", "separate ideas from a speaker’s social status"] },
      { label: "LOUIS · OPPOSE ANONYMITY", heading: "Louis’s Side", clues: ["reduce accountability for harmful posts", "make cyberbullies difficult to identify", "encourage hate speech and threats", "allow users to create multiple abusive accounts", "make misinformation easier to spread", "require verified identities while protecting public privacy"] },
    ],
    teacherModel: "I agree with Arjun’s idea because anonymity can protect people who need to discuss serious problems without revealing their identities. For example, employees may safely report corruption or unsafe working conditions when they do not have to publish their names. Louis argues that anonymity encourages cyberbullying and hate speech. However, platforms can investigate abusive accounts, preserve private verification records, and remove users who violate clear community rules. Therefore, carefully managed anonymity can protect vulnerable voices while still holding harmful users accountable.",
  },
  7: {
    lesson: 7,
    slug: "seven",
    subtitle: "Should Governments Introduce a Sugar Tax?",
    professor: <>As we discussed in class, some countries have implemented a special tax on snacks and drinks that are high in sugar. The goal is to reduce sugar consumption, which is linked to health problems such as obesity. There is considerable debate about whether this type of tax is fair or effective. <strong>Should governments use this strategy to reduce sugar consumption, or should a sugar tax be avoided?</strong></>,
    speakers: [
      { name: "BETH", text: "Personally, I think a sugar tax is a great idea because it encourages people to consume less sugar, which can lead to better health outcomes. It has been shown to work in countries such as Mexico, where the consumption of sugar-sweetened beverages decreased slightly after the tax was implemented." },
      { name: "GREG", text: "Although something needs to be done to address the obesity epidemic, I do not think a sugar tax is the best solution. Independent businesses and mom-and-pop shops may be unable to absorb the tax and will have to pass the cost on to consumers." },
    ],
    studentSample: "I agree with Beth’s idea because a sugar tax can encourage consumers to choose healthier food and drinks. For example, if sugary soda becomes more expensive than water or unsweetened tea, some shoppers may select the healthier and cheaper option. Greg argues that small businesses will have to pass the additional cost on to consumers. However, the tax can be introduced gradually, and its revenue can support health education or help small stores offer healthier products. Therefore, a carefully designed sugar tax can reduce excessive sugar consumption without placing an unreasonable burden on local businesses.",
    teacherSides: [
      { label: "BETH · SUPPORT A SUGAR TAX", heading: "Beth’s Side", clues: ["discourage excessive sugar consumption", "reduce obesity and related illnesses", "encourage companies to reformulate products", "make healthier options more attractive", "raise money for health programs", "build on results from countries with similar taxes"] },
      { label: "GREG · OPPOSE A SUGAR TAX", heading: "Greg’s Side", clues: ["increase prices for consumers", "place a burden on lower-income families", "hurt small and independent businesses", "allow people to buy untaxed substitutes", "fail to address exercise and overall diet", "prefer education and clearer nutrition labels"] },
    ],
    teacherModel: "I agree with Greg’s idea because a sugar tax may place a disproportionate burden on lower-income consumers without changing their overall eating habits. For example, families with limited budgets may simply pay more for familiar products while cutting spending on other necessities. Beth argues that the tax can reduce sugar consumption and improve public health. However, governments could achieve this goal more fairly by requiring clear nutrition labels, improving school meals, and providing affordable healthy alternatives. Therefore, education and access may be more effective than raising the price of selected foods and drinks.",
  },
  8: {
    lesson: 8,
    slug: "eight",
    subtitle: "Can We Still Protect the Environment?",
    professor: <>Human beings now face the dual challenges of climate change and environmental degradation. Some people doubt that the state of the environment will improve in the coming years, while others believe that we can still take action to mitigate the damage. <strong>Is the situation truly hopeless, or can we make positive changes to protect the environment for future generations?</strong></>,
    speakers: [
      { name: "SUZY", text: "I believe the situation is hopeless. Climate change is already having a devastating impact on our planet, and it is only going to get worse. Despite efforts to mitigate the damage, we have already caused irreparable harm to the environment. We must accept that we cannot undo the damage and focus on adapting to the changes that are coming." },
      { name: "TAEWAN", text: "Although the challenges of climate change and environmental degradation are daunting, I remain hopeful that we can meet them. Progress has already been made in reducing greenhouse gas emissions by increasing the use of renewable energy sources such as the sun and wind. If we continue to make sustainable choices, we can create a better future for generations to come." },
    ],
    studentSample: "I agree with Taewan’s idea because technological progress and coordinated action can still reduce future environmental damage. For example, many communities are replacing fossil fuels with solar and wind power, which lowers greenhouse gas emissions without preventing people from using electricity. Suzy argues that some environmental harm is already irreversible. However, the fact that we cannot repair every past loss does not mean that further damage is unavoidable. Therefore, governments, companies, and individuals should continue making sustainable choices to protect as much of the environment as possible.",
    teacherSides: [
      { label: "SUZY · THE SITUATION IS HOPELESS", heading: "Suzy’s Side", clues: ["recognize irreversible environmental damage", "prepare communities for extreme weather", "focus resources on adaptation", "protect people already facing climate effects", "avoid unrealistic promises", "prioritize the most vulnerable regions"] },
      { label: "TAEWAN · POSITIVE CHANGE IS POSSIBLE", heading: "Taewan’s Side", clues: ["expand solar and wind energy", "improve batteries and clean technology", "protect forests and natural habitats", "reduce waste and plastic consumption", "strengthen international cooperation", "prevent future damage even when past harm remains"] },
    ],
    teacherModel: "I agree with Suzy’s idea that societies must give greater attention to adapting to environmental changes that are already occurring. For example, coastal cities need stronger flood defenses and emergency plans because rising seas and severe storms cannot be stopped immediately. Taewan argues that renewable energy and sustainable choices can create a better future. However, these long-term solutions will not fully protect communities from dangers they face today, so governments must also invest in practical adaptation. Therefore, environmental policy should prepare people for unavoidable effects while continuing efforts to limit future damage.",
  },
  9: {
    lesson: 9,
    slug: "nine",
    subtitle: "Does Intense Competition Improve Professional Sports?",
    professor: <>Sports were once played by amateur athletes mainly for recreation. Today, professional sports have become far more competitive, and issues that go against the spirit of sportsmanship can arise. <strong>Do you think intense competition contributes to the development of professional sports, or does it contradict the true spirit of sports? Why?</strong></>,
    speakers: [
      { name: "MEGHAN", text: "Competition is not detrimental to sports. It can actually strengthen the spirit of sportsmanship. When we watch the Olympics, we often see great moments in which the first-place winner congratulates the second-place winner after an event. Competition can create a sense of camaraderie and sportsmanship between opponents." },
      { name: "RAJ", text: "I think intense competition in professional sports can be harmful to both athletes and the industry. A great deal of money is involved, and as competition becomes more intense, large companies that sponsor sporting events gain more power. As a result, sports can become little more than a way for companies to advertise their products." },
    ],
    studentSample: "I agree with Raj’s idea that intense competition can have a negative effect on professional sports. This is because the pressure to win can create a win-at-all-costs mentality. For example, I have witnessed athletes getting into trouble for using performance-enhancing drugs at several Olympic Games and other sporting events. Meghan argues that competition can create camaraderie and sportsmanship between opponents. However, a few respectful moments do not eliminate the serious problems caused by excessive pressure, such as doping and match-fixing. Therefore, professional sports should place athletes’ health, fair play, and integrity above profit and winning.",
    teacherSides: [
      { label: "MEGHAN · COMPETITION DEVELOPS SPORTS", heading: "Meghan’s Side", clues: ["motivate athletes to improve their skills", "produce exciting performances and new records", "create mutual respect between strong opponents", "teach discipline, resilience, and fair play", "attract fans and investment to professional sports", "encourage athletes to congratulate and learn from one another"] },
      { label: "RAJ · COMPETITION UNDERMINES SPORTSMANSHIP", heading: "Raj’s Side", clues: ["create a win-at-all-costs mentality", "increase pressure to use performance-enhancing drugs", "encourage match-fixing or deliberate interference", "give sponsors too much influence over sporting decisions", "put athletes’ physical and mental health at risk", "make profit more important than fair play"] },
    ],
    teacherModel: "I agree with Meghan’s idea because strong competition motivates athletes to improve and can produce memorable examples of respect between opponents. For example, Olympic athletes often congratulate one another after a close event, showing that the desire to win can exist alongside good sportsmanship. Raj argues that money and corporate sponsorship can make professional sports overly commercial. However, leagues can protect fair competition through strict anti-doping rules, transparent officiating, and limits on sponsors’ influence. Therefore, intense competition can help professional sports develop when clear rules keep winning from becoming more important than integrity.",
  },
  10: {
    lesson: 10,
    slug: "ten",
    subtitle: "Should Alcohol Advertising Be Prohibited?",
    professor: <>As we discussed in class, advertising is everywhere, and it is becoming more prevalent because of technology. Advertisements appear constantly in mobile games and online videos. Although some advertisements are simply an annoyance, others may be more problematic. In particular, alcohol advertising is quite contentious. <strong>Should alcohol advertising be prohibited, or should companies be free to promote this type of product?</strong></>,
    speakers: [
      { name: "LUCY", text: "I don’t think alcohol should be advertised at all. The negative health effects of alcohol consumption are well documented, and allowing companies to advertise this type of product makes things worse. The government outlawed smoking commercials because tobacco is bad for our health, and the same should be done with alcohol advertisements." },
      { name: "ARTHUR", text: "All companies have the right to advertise their products. Allowing some advertisements but not others is no different from allowing some people to have freedom of speech but not others. Alcohol is not illegal, and manufacturers even remind people to drink responsibly. After that, it is the consumer’s decision whether to drink or not." },
    ],
    studentSample: <><strong>While I understand Lucy&apos;s concern, I find Arthur&apos;s viewpoint more convincing</strong>. Alcohol is a legal product for adults, so companies should be allowed to advertise it. Advertising itself does not force people to drink, and adults should be responsible for their own choices. For example, alcohol companies can promote their products while following strict rules about age limits and where advertisements appear. Lucy argues that alcohol advertising may cause health problems and encourage people to drink more. However, banning all advertisements may be too extreme. Instead, the government can restrict advertisements aimed at young people and require health warnings. Therefore, alcohol companies should be free to advertise as long as strong regulations are in place.</>,
    teacherSides: [
      { label: "LUCY · PROHIBIT ALCOHOL ADVERTISING", heading: "Lucy’s Side", clues: ["reduce exposure among children and teenagers", "discourage excessive alcohol consumption", "protect public health", "treat alcohol advertising like tobacco advertising", "prevent companies from glamorizing drinking", "reduce alcohol-related accidents and illness"] },
      { label: "ARTHUR · ALLOW ALCOHOL ADVERTISING", heading: "Arthur’s Side", clues: ["protect commercial freedom of speech", "recognize alcohol as a legal adult product", "allow adults to make their own choices", "require responsible-drinking messages", "restrict placement rather than ban all advertisements", "use age limits and health warnings"] },
    ],
    teacherModel: "I agree with Lucy’s idea because alcohol advertisements can make drinking appear attractive to young people before they are mature enough to understand the risks. For example, advertisements that connect alcohol with popularity or exciting social events may influence teenagers’ attitudes toward drinking. Arthur argues that alcohol is legal and that adults should make their own decisions. However, companies can still provide product information in licensed stores without promoting alcohol widely through games and online videos. Therefore, strict limits on alcohol advertising would protect public health while preserving adults’ freedom to purchase legal products.",
  },
  11: {
    lesson: 11,
    slug: "eleven",
    subtitle: "Does Globalization Threaten Cultural Uniqueness?",
    professor: <>One of the biggest consequences of technological advancement in the modern world is globalization. The internet, social media, and new methods of international travel have made it easier than ever before for people around the world to connect and share with one another. Thus, we now find ourselves living in a global society. <strong>In such an environment, do you think cultures are becoming too similar, or will each culture continue to have qualities that make it unique?</strong></>,
    speakers: [
      { name: "ALANA", text: "I think globalization is making cultures more similar to one another. People nowadays watch the same movies and listen to the same songs. We talk about the same major issues online. Every country seems to have Starbucks and McDonald’s. A great deal of uniqueness is being lost because countries share so many of the same things." },
      { name: "MARK", text: "Alana’s point may be valid in some ways. However, the technological advances that contribute to globalization can actually make it easier for cultures to maintain their distinctive features. Young people can easily find information about cultural practices online. If the younger generation becomes interested in a tradition, it is less likely to disappear." },
    ],
    studentSample: <><strong>Alana’s point may be valid in some ways. However, I believe</strong> globalization can actually help cultures preserve their unique traditions. <strong>Nowadays,</strong> many travel YouTubers introduce the traditional customs, food, music, and festivals of different countries. Their content helps me understand foreign cultures and teaches me the value of tradition and cultural uniqueness. <strong>Alana mentions that </strong>Starbucks and McDonald’s are examples of how countries are losing their uniqueness. <strong>However,</strong> these are simply popular modern products and do not replace traditional culture. <strong>Therefore,</strong> globalization can spread modern culture while still helping each country preserve its own traditions and identity.</>,
    teacherSides: [
      { label: "ALANA · CULTURES ARE BECOMING SIMILAR", heading: "Alana’s Side", clues: ["share the same movies, music, and online trends", "see global brands in cities around the world", "replace local products with internationally popular ones", "use similar technology and social media platforms", "reduce interest in traditional customs among young people", "make languages and lifestyles more uniform"] },
      { label: "MARK · CULTURES CAN REMAIN UNIQUE", heading: "Mark’s Side", clues: ["share traditional food, music, and festivals online", "help young people rediscover cultural practices", "introduce local traditions to international audiences", "use tourism to support artisans and cultural events", "preserve languages and stories in digital archives", "adopt modern products without abandoning cultural identity"] },
    ],
    teacherModel: "I agree with Alana’s idea that globalization can gradually weaken cultural differences, especially among younger generations. This is because global media and international brands repeatedly expose young people to the same lifestyles, while local traditions receive less attention. For example, teenagers in many countries follow the same online trends, wear similar clothing, and spend more time consuming international entertainment than learning local traditions. Mark argues that technology can help people discover and preserve cultural practices. However, simply finding information online does not guarantee that people will continue practicing those traditions in daily life. Therefore, communities should actively teach local customs and languages so that global connections do not make cultures increasingly alike.",
  },
  12: {
    lesson: 12,
    slug: "twelve",
    subtitle: "Which Work Schedule Improves Productivity?",
    professor: <>Flexible and fixed work schedules are two ways in which employers can structure their employees’ work hours. A fixed work schedule requires employees to work the same hours each day, while a flexible work schedule allows them to adjust their working hours to fit their personal needs. <strong>Which work schedule do you believe is more helpful for improving employees’ productivity: a flexible work schedule or a fixed work schedule? Why?</strong></>,
    speakers: [
      { name: "HANNAH", text: "I would give employees the option to choose their own hours. These days, many people value work-life balance. Flexible working hours provide that, and employers end up with happier workers as a result. That is why I think allowing employees to set their own schedules would lead to an increase in overall productivity." },
      { name: "DAMINA", text: "I think it would be hard for employees to collaborate and get to know one another if they were all working different hours. The work process could also become less efficient because it would take longer to get answers to questions and solve problems. Furthermore, it would be difficult to hold emergency group meetings if some people were not present." },
    ],
    studentSample: <><strong><u>Damina</u>’s point may be valid in some ways. However, I believe</strong> flexible work schedules can improve employees’ productivity. Employees can choose working hours that match their energy levels and personal responsibilities. <strong>For example,</strong> someone who concentrates better in the morning could start work earlier and finish difficult tasks before becoming tired. Finishing earlier could also provide more time to rest and take care of family needs, helping the employee return to work feeling refreshed. <strong><u>Damina</u> mentions that </strong>different working hours can make collaboration difficult and delay answers to questions. <strong>However,</strong> companies can set common hours when everyone is available for meetings and discussions. <strong>Therefore,</strong> flexible schedules can support work-life balance and productivity while still allowing effective teamwork.</>,
    teacherSides: [
      { label: "HANNAH · FLEXIBLE WORK SCHEDULE", heading: "Hannah’s Side", clues: ["allow employees to work during their most productive hours", "improve work-life balance", "reduce commuting time and stress", "help parents and caregivers manage responsibilities", "increase job satisfaction and motivation", "let employees rest and prepare more effectively"] },
      { label: "DAMINA · FIXED WORK SCHEDULE", heading: "Damina’s Side", clues: ["make collaboration faster and easier", "ensure coworkers are available at the same time", "support emergency meetings and quick decisions", "create clear boundaries and predictable routines", "help new employees build relationships", "prevent delays when workers need answers"] },
    ],
    teacherModel: "I agree with Damina’s idea because a fixed work schedule makes communication and teamwork more efficient. For example, when every team member is available during the same hours, employees can ask questions, solve urgent problems, and make decisions without waiting. Hannah argues that flexible hours can improve work-life balance and help employees focus. However, companies can support work-life balance in other ways, such as allowing occasional remote work while keeping common office hours. Therefore, a fixed schedule can improve productivity by making collaboration more reliable.",
  },
  13: {
    lesson: 13,
    slug: "thirteen",
    subtitle: "Does Social Media Connect People or Cause Loneliness?",
    professor: <>Social media use has exploded in popularity over the past two decades. For many people, it has become their primary means of socially interacting with others. However, there is considerable disagreement about whether this is a positive or negative trend. <strong>Does social media help connect people and foster relationships, or does it contribute to loneliness and isolation?</strong></>,
    speakers: [
      { name: "KATIE", text: "I’m active on social media, and I think it is a great way to meet and stay in touch with others. My cousin has a rare health condition, and she was able to find a support group through social media. In addition, I can see what my friends are doing simply by looking at their photos." },
      { name: "MATEO", text: "Katie’s points are good, but we cannot ignore the negative effects of social media. People often spend more time on their phones than socializing in real life. This can make them feel isolated because virtual relationships tend to be much less fulfilling than real-life relationships." },
    ],
    studentSample: <><strong>While I understand <u>Mateo</u>’s concern, I find <u>Katie</u>’s viewpoint more convincing.</strong> Social media can help people maintain relationships and find communities that may not be available nearby. <strong>For example,</strong> Katie’s cousin found a support group for her rare health condition through social media. People who share the same difficulties can exchange advice and feel less alone even when they live far apart. <strong><u>Mateo</u> mentions that </strong>online relationships may be less fulfilling than face-to-face relationships. <strong>However,</strong> social media does not have to replace in-person communication; people can use it to arrange meetings with friends and stay in touch between visits. <strong>Therefore,</strong> social media can strengthen relationships when people balance online contact with face-to-face communication.</>,
    teacherSides: [
      { label: "KATIE · SOCIAL MEDIA CONNECTS PEOPLE", heading: "Katie’s Side", clues: ["stay in touch with friends who live far away", "find support groups for rare conditions", "meet people with similar interests or experiences", "maintain relationships through messages and photos", "help shy or isolated people join communities", "combine online contact with face-to-face communication"] },
      { label: "MATEO · SOCIAL MEDIA CAN CAUSE ISOLATION", heading: "Mateo’s Side", clues: ["replace meaningful face-to-face conversations", "encourage people to spend too much time on their phones", "make online relationships feel less fulfilling", "create unhealthy comparisons with other people", "reduce attention during family or social time", "increase loneliness despite frequent online contact"] },
    ],
    teacherModel: "I agree with Mateo’s idea that excessive social media use can contribute to loneliness and isolation. For example, people may spend an evening looking at their friends’ photos without having a real conversation with anyone. Although Katie explains that social media can help people find valuable support groups, this benefit depends on how the platforms are used. People can join helpful online communities while still limiting screen time and making room for face-to-face relationships. Therefore, social media is most beneficial when it supports real human connection instead of replacing it.",
  },
  14: {
    lesson: 14,
    slug: "fourteen",
    subtitle: "Is Data Analytics Beneficial or a Threat to Privacy?",
    professor: <>We live in the age of big data. To increase efficiency and gain a competitive edge, more organizations are using tools such as data analytics—the collection of data and the use of statistics to find trends and solve problems. Data analytics is used in industries such as finance, retail, and health care, but it also raises serious concerns. <strong>Is data analytics beneficial to people, or does it threaten individual privacy and contribute to a surveillance state? Why?</strong></>,
    speakers: [
      { name: "EDWARD", text: "I understand how data analytics can be beneficial, but I think people are right to be worried. Companies collect a great deal of our personal information, and I do not trust them to keep it private. Because they are driven by profit, there is a real possibility that they could share or sell our information." },
      { name: "SAMEER", text: "I think the advantages of data analytics outweigh the disadvantages. The world is changing, and this technology can improve our lives in many ways. For example, data analytics can help businesses make better decisions by identifying patterns and trends in consumer behavior. This can lead to more personalized and efficient services for customers." },
    ],
    studentSample: <><strong>While I understand <u>Edward</u>’s concern, I find <u>Sameer</u>’s viewpoint more convincing.</strong> Data analytics can improve important services by helping organizations recognize patterns that people might otherwise miss. <strong>For example,</strong> hospitals can analyze large amounts of health information to identify disease trends and provide earlier treatment. This can help doctors recognize patients who need extra attention and make more informed decisions about their care. <strong><u>Edward</u> mentions that </strong>companies may share or sell personal information for profit. <strong>However,</strong> governments can reduce this risk by requiring clear consent, strong data security, and serious penalties for misuse. <strong>Therefore,</strong> data analytics can benefit society when organizations use information responsibly and follow strict privacy rules.</>,
    teacherSides: [
      { label: "EDWARD · DATA ANALYTICS THREATENS PRIVACY", heading: "Edward’s Side", clues: ["collect large amounts of personal information", "share or sell customer data for profit", "track people’s behavior without clear consent", "increase the risk of data leaks and identity theft", "allow governments or companies to monitor citizens", "make it difficult for people to control their own information"] },
      { label: "SAMEER · DATA ANALYTICS BENEFITS PEOPLE", heading: "Sameer’s Side", clues: ["identify useful patterns and trends", "help businesses make better decisions", "provide more personalized and efficient services", "improve medical research and patient care", "detect fraud and other unusual activity", "solve problems by using evidence rather than guesses"] },
    ],
    teacherModel: "I agree with Edward’s idea that the rapid growth of data analytics can threaten individual privacy. For example, a company may collect a customer’s location, purchases, and online activity without clearly explaining how that information will be used. Sameer argues that data analytics can improve business decisions and provide more efficient services. However, these benefits do not require organizations to collect unlimited personal information. Companies can use anonymous data, ask for meaningful consent, and allow customers to delete their records. Therefore, data analytics should be used only under strong privacy protections.",
  },
  15: {
    lesson: 15,
    slug: "fifteen",
    subtitle: "Is Sweatshop Labor Ever Acceptable?",
    professor: <>In many developing countries, millions of workers labor in textile factories known as sweatshops. Sweatshop labor is a cost-effective and profitable solution for businesses, but the workers are expected to work long hours in poor conditions for very low wages. I want you to think about the following question: <strong>Is it ever acceptable for businesses to use sweatshop labor, or should they be held to higher ethical standards?</strong></>,
    speakers: [
      { name: "ELLEN", text: "I think businesses should definitely be held to higher ethical standards. I don’t buy clothing from brands that are known to use sweatshop labor. It’s a terrible practice, and nothing will change for the better if we continue to support it. I would much rather support companies that treat workers fairly and offer them decent pay." },
      { name: "MICHAEL", text: "I know sweatshops are bad, but I don’t see how they can be avoided. After all, they provide economic opportunities to people who may not have many other employment options, particularly in developing countries. The working conditions in sweatshops may actually be better than in other jobs like farm work." },
    ],
    studentSample: <><strong>While I understand Michael’s concern, I find Ellen’s viewpoint more convincing.</strong> I believe that using sweatshop labour is unacceptable because businesses should not make profits at the expense of workers&apos; health and safety. <strong>According to a news report,</strong> some garment workers in Bangladesh work 10 to 12 hours a day, six days a week, earning only around $110 a month. Despite their exhausting schedules, they may struggle to afford basic necessities while working in poorly ventilated factories. <strong>Michael mentions that</strong> sweatshops provide employment opportunities for people living in poverty. <strong>However,</strong> creating jobs does not justify exploiting vulnerable workers. Instead, companies should offer reasonable working hours, fair wages, and safe environments. <strong>Therefore,</strong> businesses should be held to higher ethical standards rather than continue relying on sweatshop labour.</>,
    teacherSides: [
      { label: "ELLEN · HIGHER ETHICAL STANDARDS", heading: "Ellen’s Side", clues: ["protect workers’ health and safety", "pay wages that help workers meet basic needs", "limit excessive working hours", "support brands that treat employees fairly", "improve factories while preserving jobs", "hold businesses responsible for supplier conditions"] },
      { label: "MICHAEL · EMPLOYMENT OPPORTUNITIES", heading: "Michael’s Side", clues: ["provide income where other jobs are scarce", "consider workers’ available alternatives", "avoid sudden closures that remove livelihoods", "compare factory work with other local jobs", "improve wages and safety gradually", "preserve employment while raising standards"] },
    ],
    teacherModel: "Ellen’s point may be valid in some ways. However, I believe improving existing factories is more helpful than immediately closing them. For example, a worker with few employment options could lose an important source of income if a factory suddenly shuts down. Michael’s concern about limited alternatives deserves attention. Ellen argues that businesses should treat workers fairly and offer decent pay. However, this goal can be achieved through better safety rules, fairer wages, and regular inspections while employees keep their jobs. Therefore, companies should preserve employment while ending unsafe and unfair practices, rather than treating job creation as an excuse for poor conditions.",
  },

  16: {
    lesson: 16,
    slug: "sixteen",
    subtitle: "Does Job Rotation Improve Efficiency?",
    professor: <>Over the next few weeks, we will be discussing human resource management strategies. First, job rotation has become a popular practice in many companies in recent years. It is a management strategy in which employees are moved from one job to another within the same company. Before our next class, I would like you to discuss this question: <strong>Does job rotation have a positive impact on efficiency, or does it lead to decreased productivity? Why?</strong></>,
    speakers: [
      { name: "DONOVAN", text: "Job rotation can be a good thing. When employees are given the opportunity to work in different roles, they can gain new skills and experiences, making them feel more valued by the organization. In addition, by having diverse skills, they are better prepared to take on new opportunities that they wouldn’t have been cut out for before." },
      { name: "ELSA", text: "I understand Donovan’s argument, but I think job rotation can negatively affect productivity. When employees are moved to different departments, they may lack the skills or knowledge to perform the job effectively, so they need some time to adjust. During this period of adjustment, they are not making a contribution to the company." },
    ],
    studentSample: <><strong>While I understand <u>Elsa</u>’s concern, I find <u>Donovan</u>’s viewpoint more convincing.</strong> Job rotation can improve efficiency by helping employees understand how different departments work together. <strong>For example,</strong> a customer service employee who spends time in the shipping department could learn how orders are processed and why deliveries are delayed. After returning to customer service, this employee could answer delivery questions more quickly without repeatedly asking colleagues for help. <strong><u>Elsa</u> mentions that</strong> employees need time to adjust to unfamiliar roles. <strong>However,</strong> companies can reduce this difficulty by providing training and an experienced mentor before employees take full responsibility. <strong>Therefore,</strong> well-planned job rotation can improve long-term productivity while helping workers develop useful skills.</>,
    teacherSides: [
      { label: "DONOVAN · JOB ROTATION IMPROVES EFFICIENCY", heading: "Donovan’s Side", clues: ["develop skills across several roles", "understand how departments work together", "answer questions without unnecessary delays", "cover for absent colleagues", "feel valued and motivated", "prepare for new career opportunities"] },
      { label: "ELSA · JOB ROTATION CAN REDUCE PRODUCTIVITY", heading: "Elsa’s Side", clues: ["need time to learn unfamiliar tasks", "make mistakes while adjusting", "require extra training and supervision", "interrupt established working routines", "lose time when experienced workers change roles", "benefit from staying in a specialised role"] },
    ],
    teacherModel: <><strong><u>Donovan</u>’s point may be valid in some ways. However, I believe</strong> frequent job rotation can reduce productivity when employees perform specialised tasks. <strong>For example,</strong> an experienced accountant moved into sales would need to learn unfamiliar procedures, while a replacement would need time to understand the accounting work. Both departments could become less efficient during the transition. <strong><u>Donovan</u> mentions that</strong> working in different roles helps employees gain useful skills. <strong>However,</strong> companies can offer training and short visits to other departments without repeatedly changing employees’ main responsibilities. <strong>Therefore,</strong> job rotation should be used selectively, with enough preparation, rather than applied to every employee regardless of the role.</>,
  },

  17: {
    lesson: 17,
    slug: "seventeen",
    subtitle: "Is Cancel Culture Necessary or a Form of Censorship?",
    professor: <>Nowadays, it’s important to use politically correct language that doesn’t offend people based on their gender, race, or physical condition. When celebrities fail to use the correct terms, there are often public protests to have them removed from movies or shows. This trend is referred to as cancel culture. <strong>But is cancel culture necessary to create a society that is free of discrimination, or is it a form of censorship? Why?</strong></>,
    speakers: [
      { name: "OLIVIA", text: "We should be careful not to offend anyone, of course, but I think cancel culture goes too far. It’s almost like celebrities are being forced to censor themselves. And if these people are scared to voice their opinions because of the chance they might be criticized, how are people supposed to have productive discussions?" },
      { name: "JUSTIN", text: "Cancel culture is necessary to hold people accountable for their harmful actions and words. Sure, having to use politically correct terminology can be difficult at times, but it’s the least we can do to respect our fellow humans. When people use hurtful language, others might feel excluded, and this can create a hostile environment." },
    ],
    studentSample: <><strong><u>Olivia</u>’s point may be valid in some ways. However, I believe</strong> cancel culture can help reduce discrimination when it holds people accountable for repeated harmful behaviour. <strong>For example,</strong> if a television host repeatedly mocks people with disabilities despite receiving complaints, viewers could demand that the programme replace the host. This would show that humiliating a group of people has consequences. <strong><u>Olivia</u> mentions that</strong> fear of criticism can prevent productive discussions. <strong>However,</strong> people can express different opinions without insulting others, and responses should consider the context and whether the speaker apologises. <strong>Therefore,</strong> cancel culture can encourage respect when consequences are proportionate and people have opportunities to learn from their mistakes.</>,
    teacherSides: [
      { label: "OLIVIA · CONCERNS ABOUT CENSORSHIP", heading: "Olivia’s Side", clues: ["make people afraid to express different opinions", "discourage productive public discussions", "judge comments without considering context", "punish a mistake too severely", "allow apologies and opportunities to learn", "use constructive criticism before demanding removal"] },
      { label: "JUSTIN · ACCOUNTABILITY AND RESPECT", heading: "Justin’s Side", clues: ["hold public figures responsible for harmful words", "protect people from repeated discriminatory insults", "help excluded groups feel respected", "show that harmful behaviour has consequences", "encourage more respectful public communication", "use proportionate responses that consider apologies"] },
    ],
    teacherModel: <><strong>While I understand <u>Justin</u>’s concern, I find <u>Olivia</u>’s viewpoint more convincing.</strong> Cancel culture can discourage open discussion when people fear losing their careers over a single mistake. <strong>For example,</strong> a celebrity who uses an outdated term without intending to offend anyone could face demands for removal before having a chance to apologise. This may encourage others to remain silent instead of asking questions and learning. <strong><u>Justin</u> mentions that</strong> people should be held accountable for hurtful language. <strong>However,</strong> accountability can involve explaining the harm, requesting an apology, and encouraging better behaviour. <strong>Therefore,</strong> society should challenge discrimination while giving people reasonable opportunities to correct their mistakes.</>,
  },

  18: {
    lesson: 18,
    slug: "eighteen",
    subtitle: "Will Rural Communities Continue to Decline?",
    professor: <>Experts are concerned about the phenomenon of rural depopulation, also known as the “rural exodus”—and for good reason. Many rural areas are currently facing challenges such as declining populations and low birth rates, as more and more young people migrate to urban centers in search of better opportunities. Given these circumstances, I want to ask you: <strong>fifty years from now, will rural communities continue to decline? Why or why not?</strong></>,
    speakers: [
      { name: "JASPER", text: "It is highly likely that rural communities will have fewer and fewer people in fifty years. With education, health-care, and entertainment, it is not surprising that young people are leaving rural regions. Unless something drastically changes, which I doubt, I do not see this trend reversing." },
      { name: "FELIX", text: "As I see it, rural towns will flourish in the future. While it is true that some are experiencing depopulation, most people recognize the inherent value and resilience of these small towns. They have a unique charm and offer a sense of community that many people still cherish." },
    ],
    studentSample: <><strong>While I understand <u>Jasper</u>’s concern, I find <u>Felix</u>’s viewpoint more convincing.</strong> I believe rural communities can recover because remote work allows people to earn a living without moving to a city. They can keep their jobs while enjoying affordable housing and closer relationships with their neighbors. <strong>From my own experience,</strong> my friend Mary, a software designer, moved to a rural town after her company allowed her to work remotely. She now shops at local stores and participates in community events, supporting the local economy. <strong><u>Jasper</u> mentions that</strong> young people leave rural areas for better opportunities. <strong>However,</strong> remote work allows some people to pursue their careers without living in cities. With reliable internet access, more towns could attract residents like Mary. <strong>Therefore,</strong> rural communities will not necessarily continue to decline over the next fifty years.</>,
    teacherSides: [
      { label: "JASPER · CONTINUED RURAL DECLINE", heading: "Jasper’s Side", clues: ["leave for education and career opportunities", "seek easier access to health care", "prefer a wider choice of entertainment", "face low birth rates and aging populations", "lose services as the customer base shrinks", "struggle to attract young families back"] },
      { label: "FELIX · RURAL COMMUNITIES CAN RECOVER", heading: "Felix’s Side", clues: ["value close relationships with neighbors", "preserve the charm of small towns", "attract remote workers with reliable internet", "offer affordable housing for young families", "support local businesses through new residents", "keep schools open as families move in"] },
    ],
    teacherModel: <><strong>While I understand <u>Felix</u>’s concern, I find <u>Jasper</u>’s viewpoint more convincing.</strong> I believe many rural communities will continue to decline because the loss of essential services encourages more families to leave. Schools, clinics, and shops need enough residents to remain open. <strong>For example,</strong> if a local school closes, parents may move to a larger town so their children can attend school nearby. Their departure would also reduce the number of customers supporting local businesses. <strong><u>Felix</u> mentions that</strong> rural towns offer a strong sense of community. <strong>However,</strong> close relationships cannot replace access to education and health care. Even families who value their neighbors may leave when essential services disappear. <strong>Therefore,</strong> many rural communities may continue to decline over the next fifty years unless they receive sustained support.</>,
  },

  19: {
    lesson: 19,
    slug: "nineteen",
    subtitle: "Which Teaching Method Is Most Effective?",
    professor: <>Today, I want to look at effective teaching methods. The approach used by teachers can significantly affect students’ academic achievements. But which teaching method is the best? Is it the use of questioning and answering to encourage participation? Is it a problem-solving approach that enables students to resolve the challenges they face? Or is it an experimental approach that allows students to directly observe and verify outcomes? <strong>Which approach is the most effective, and why?</strong></>,
    speakers: [
      { name: "EVA", text: "I would argue that the best teaching method is the use of questioning and answering to encourage participation. This approach promotes active engagement and critical thinking among students. Inspiring them to think deeply and articulate their thoughts through questioning stimulates learning and helps them develop problem-solving skills." },
      { name: "TOBY", text: "An experimental approach would potentially yield the best academic results. By actively participating in a scientific process, students gain firsthand experience in analyzing data. Students can use this process to develop a deeper conceptual understanding of the subject matter by directly observing cause-and-effect relationships and verifying outcomes." },
    ],
    studentSample: <><strong>While I understand <u>Eva</u>’s concern, I find <u>Toby</u>’s viewpoint more convincing.</strong> I believe experiments are the most effective teaching method because students can connect abstract ideas with observable results. <strong>From my own experience,</strong> I once learned about plant growth by growing two plants under different light conditions in science class. My group kept the amount of water the same and recorded their growth each week. Seeing the differences helped me understand the role of light more clearly than reading an explanation alone. <strong><u>Eva</u> mentions that</strong> questioning encourages participation and critical thinking. <strong>However,</strong> teachers can include questions before and after an experiment, asking students to predict results and explain their observations. <strong>Therefore,</strong> experiments can combine active participation with concrete evidence, helping students develop a deeper understanding of what they learn.</>,
    teacherSides: [
      { label: "EVA · QUESTIONING AND ANSWERING", heading: "Eva’s Side", clues: ["encourage students to explain their reasoning", "identify misunderstandings through follow-up questions", "involve quieter students with thinking time", "use questions across different subjects", "ask why rather than accepting one-word answers"] },
      { label: "TOBY · EXPERIMENTAL LEARNING", heading: "Toby’s Side", clues: ["connect abstract concepts with observable results", "make predictions and compare them with evidence", "change one variable while keeping others constant", "record observations and analyze data", "include questions before and after experiments"] },
      { label: "THIRD OPTION · PROBLEM-SOLVING", heading: "Another Valid Position", clues: ["choose a realistic challenge with a clear goal", "compare possible solutions and explain a choice", "apply knowledge to practical situations", "test a solution and revise it", "explain why this method is more effective than the alternatives"] },
    ],
    teacherModel: <><strong><u>Toby</u>’s point may be valid in some ways. However, I believe</strong> questioning and answering is the most effective teaching method because it helps teachers identify and correct misunderstandings immediately. <strong>For example,</strong> during a literature lesson, a teacher could ask why a character hides important information. If a student gives an unsupported answer, the teacher can ask which detail in the chapter supports that interpretation. This encourages the student to examine the text and explain their reasoning. <strong><u>Toby</u> mentions that</strong> experiments help students understand cause-and-effect relationships. <strong>However,</strong> experiments are not equally practical in every subject, while thoughtful questions can be used in literature, history, and science. <strong>Therefore,</strong> questioning is a flexible approach that promotes participation while helping students build stronger arguments.</>,
  },

  20: {
    lesson: 20, slug: "twenty", subtitle: "What Are the Disadvantages of a Nomadic Lifestyle?",
    professor: <><strong>Dr. Achebe:</strong> Recently, economic and technological changes have made it possible for some people to give up the idea of a “home” as a city or town where one resides for many years, thus becoming more nomadic—living and working from place to place, without ever “settling down” in one location. For those with the means to accomplish it, this lifestyle might be very fulfilling or liberating, but there must be disadvantages as well. <strong>What do you think those disadvantages are?</strong></>,
    speakers: [
      { name: "CLAIRE", text: "I think this is a romantic idea that is only realistic for younger people. As people age, they need more and more support. For example, it is helpful for them to have a regular doctor who knows their medical history. That sort of support can’t happen if you’re always moving." },
      { name: "KELLY", text: "Being a modern nomad seems appealing, but how empowering is it? The disadvantage to this life is that you will likely feel like a foreigner in the places you spend your time, and that can be an obstacle to your success. Only at ‘home,’ where you feel culturally connected to other people within familiar surroundings, can you really thrive." },
    ],
    studentSample: <><strong>I agree with <u>Kelly</u>’s point about the importance of feeling connected to others.</strong> I believe a major disadvantage of a nomadic lifestyle is the difficulty of building lasting relationships. <strong>This is because</strong> close friendships usually develop through repeated contact and shared experiences, which frequent moves can interrupt. <strong>For example,</strong> a remote worker who moves to a new city every few months might join a local sports club and begin making friends. Just as those friendships become stronger, the worker leaves and has to start again somewhere else. Staying in touch online may involve different time zones and fewer opportunities to spend time together. Over time, the worker could feel lonely and miss having close friends nearby. <strong>Therefore,</strong> constantly moving can make it difficult to develop the stable relationships and sense of belonging needed for emotional well-being.</>,
    teacherSides: [
      { label: "OPTION 1 · RELATIONSHIPS", heading: "Difficulty Building Lasting Friendships", clues: [
        "Main idea: frequent moves can make close friendships difficult to maintain.",
        "Reason: trust develops through regular contact and shared experiences.",
        "Explanation: people may leave before new friendships become strong.",
        "Example: a remote worker joins a local sports club, then moves away after a few months.",
        "Develop the example: different schedules make regular calls difficult, and shared activities stop.",
        "Result: the worker may have many casual contacts but few close friends nearby."
      ] },
      { label: "OPTION 2 · RELIABLE SUPPORT", heading: "Difficulty Finding Trusted Help", clues: [
        "Main idea: moving frequently can interrupt access to dependable local support.",
        "Reason: people need time to find reliable doctors, services, and contacts.",
        "Explanation: familiar providers may know their needs, while new providers need that information again.",
        "Example: a worker’s laptop breaks shortly before a deadline in an unfamiliar city.",
        "Develop the example: the worker has no trusted repair shop or nearby friend who can lend a computer.",
        "Result: searching for help may take hours, increase stress, and delay important work."
      ] },
      { label: "OPTION 3 · EXPENSES", heading: "Higher Travel and Moving Costs", clues: [
        "Main idea: a nomadic lifestyle can make everyday living more expensive.",
        "Reason: repeated journeys and temporary accommodation can add to regular expenses.",
        "Explanation: transport, baggage fees, and new household supplies may have to be paid for repeatedly.",
        "Example: a freelancer changes cities every two months and books short stays each time.",
        "Develop the example: travel costs and higher nightly rental rates use up money intended for savings.",
        "Result: the freelancer may have less money available for emergencies or long-term goals."
      ] },
      { label: "OPTION 4 · WORK", heading: "Disrupted Work and Lower Productivity", clues: [
        "Main idea: changing locations can make it harder to work consistently.",
        "Reason: each new place may have different internet quality, noise levels, and time zones.",
        "Explanation: finding a suitable workspace takes time away from normal responsibilities.",
        "Example: an online tutor arrives at a rental with an unstable internet connection.",
        "Develop the example: lessons are interrupted, and the tutor spends the afternoon searching for another workspace.",
        "Result: the tutor may lose working time, income, or students’ trust."
      ] },
      { label: "OPTION 5 · CULTURAL ADJUSTMENT", heading: "Repeated Language and Cultural Barriers", clues: [
        "Main idea: repeatedly adapting to unfamiliar places can make daily tasks difficult.",
        "Reason: language, local customs, and everyday systems may change from one location to another.",
        "Explanation: short stays may end before people become comfortable communicating and finding their way around.",
        "Example: someone moves to a country whose language they do not speak well.",
        "Develop the example: arranging internet service or asking a landlord for a repair takes extra time and help.",
        "Result: ordinary tasks may become stressful and leave the person feeling less independent."
      ] },
      { label: "OPTION 6 · DAILY ROUTINES", heading: "Difficulty Maintaining a Stable Routine", clues: [
        "Main idea: constant relocation can interrupt healthy and familiar daily habits.",
        "Reason: travel, packing, and changing accommodation repeatedly disturb established routines.",
        "Explanation: people must keep finding suitable places to cook, exercise, and rest.",
        "Example: someone with a regular cooking and exercise routine moves to a room without a kitchen or a nearby gym.",
        "Develop the example: the person relies on takeaway meals and stops exercising while arranging the next move.",
        "Result: maintaining balanced habits may become harder, and daily life can feel tiring and unsettled."
      ] },
    ],
    teacherModel: <><strong>I agree with <u>Claire</u>’s point about the need for reliable support.</strong> In addition to medical care, I think a major disadvantage of a nomadic lifestyle is the difficulty of finding practical help when unexpected problems occur. <strong>This is because</strong> people who move frequently have less time to build a network of trusted local contacts. <strong>For example,</strong> someone whose laptop breaks shortly before an important work deadline may not know a reliable repair service in a new city. Without nearby friends who can recommend a shop or lend a computer, the person could spend hours searching for help and miss the deadline. Repeatedly finding essential services also takes time away from work and rest. <strong>Therefore,</strong> the need to rebuild a support network after each move can make a nomadic lifestyle stressful and disrupt everyday responsibilities.</>,
  },

};

function IncorporatingLesson13Material() {
  return <LaterIncorporatingLessonMaterial lesson={13} />;
}

function DataAnalyticsBackgroundPage() {
  return (
    <section className="full-material writing-material discussion-background-page cancel-culture-background data-analytics-background" id="lesson-14-background" lang="en">
      <div className="material-title-row">
        <div><span>TEMPLATE 1 · LESSON 14 · ADDITIONAL STUDY</span><h2>Understanding Data Analytics</h2><p className="material-version">Benefits, privacy, and surveillance</p></div>
        <div className="material-actions"><button className="cancel-print-button" onClick={() => printDiscussionWriting("background")}>Print additional study</button></div>
      </div>
      <section className="cancel-definition">
        <h3>1. What Is Data Analytics?</h3>
        <p><strong>Data analytics</strong> means examining information to find patterns and make better decisions. Data can include purchases, medical records, locations, or online activity. For example, a shop can study sales to decide which products to stock. Analytics can support predictions, but a pattern does not always explain its cause.</p>
      </section>
      <section className="cancel-section">
        <h3>2. Benefits and Risks</h3>
        <div className="cancel-table-wrap"><table>
          <thead><tr><th>How It Can Help</th><th>How It Can Harm</th></tr></thead>
          <tbody>
            <tr><td><strong>Health care:</strong> Analysing health data can help identify disease trends and support treatment decisions.</td><td><strong>Loss of privacy:</strong> Combining records can reveal a person’s habits, health, or movements without meaningful consent.</td></tr>
            <tr><td><strong>Business efficiency:</strong> Sales and delivery patterns can help companies reduce waste, plan stock, and improve services.</td><td><strong>Manipulation:</strong> Detailed profiles can be used to target people with messages that exploit their fears or weaknesses.</td></tr>
            <tr><td><strong>Fraud detection:</strong> Banks can flag unusual transactions for review, helping protect customers from theft.</td><td><strong>Data breaches and discrimination:</strong> Stolen records can expose sensitive information. Biased data or inaccurate predictions can lead to unfair decisions about jobs, loans, or security.</td></tr>
          </tbody>
        </table></div>
        <p className="cancel-caption">These are possible uses and risks, not guaranteed outcomes. An unusual transaction is a reason to check, not proof of fraud.</p>
      </section>
      <section className="cancel-section">
        <h3>3. What Is a Surveillance State?</h3>
        <p>A <strong>surveillance state</strong> is a country where the government extensively monitors people’s activities, communications, or movements. Analytics can make it easier to connect camera images, location records, and online activity. People may avoid expressing opinions if they fear being watched or punished.</p>
        <p><strong>Important distinction:</strong> Monitoring disease trends is different from tracking named individuals. Public-health “surveillance” means monitoring health patterns; the word alone does not imply a surveillance state.</p>
      </section>
      <section className="cancel-section">
        <h3>4. Real-World Examples</h3>
        <div className="analytics-real-cases">
          <article><h4>Public health · CDC wastewater monitoring</h4><p>The US CDC analyses wastewater data to monitor infectious diseases in communities. This supports public-health decisions using community trends rather than individual medical records. <a href="https://www.cdc.gov/wastewater/about/" target="_blank" rel="noreferrer">Source: CDC</a></p></article>
          <article><h4>Privacy · Cambridge Analytica, 2019</h4><p>The FTC found that the company deceptively collected Facebook users’ personal information for voter profiling and targeting. This illustrates a risk of using personal data without honest disclosure; it does not prove that targeting changed an election result. <a href="https://www.ftc.gov/news-events/news/press-releases/2019/12/ftc-issues-opinion-order-against-cambridge-analytica-deceiving-consumers-about-collection-facebook" target="_blank" rel="noreferrer">Source: FTC</a></p></article>
          <article><h4>Unfair decisions · Rite Aid, 2023</h4><p>The FTC alleged that the retailer’s facial recognition system produced false matches, leading to wrongful accusations and disproportionately harming people of colour. This shows why accuracy checks and human review matter. <a href="https://www.ftc.gov/news-events/news/press-releases/2023/12/rite-aid-banned-using-ai-facial-recognition-after-ftc-says-retailer-deployed-technology-without" target="_blank" rel="noreferrer">Source: FTC</a></p></article>
        </div>
      </section>
      <section className="cancel-section">
        <h3>5. Useful Ideas for Writing</h3>
        <div className="cancel-table-wrap"><table>
          <thead><tr><th>Positive Argument</th><th>Negative Argument</th></tr></thead>
          <tbody><tr><td><strong>Idea:</strong> Analytics can improve people’s lives by helping organisations make informed decisions.<br /><strong>Explain:</strong> Recognising patterns helps them respond to problems sooner.<br /><strong>Example:</strong> Community health data can help officials plan a response to rising infections.</td><td><strong>Idea:</strong> Unrestricted analytics can threaten privacy and fairness.<br /><strong>Explain:</strong> People may lose control over sensitive information or be judged by inaccurate profiles.<br /><strong>Example:</strong> A false facial recognition match can cause an innocent person to be accused.</td></tr></tbody>
        </table></div>
        <p><strong>Balanced position:</strong> Data analytics is beneficial when organisations collect only necessary data, explain its use, protect it, test for bias, and allow human review. These safeguards reduce risks; they do not remove every risk.</p>
      </section>
      <a className="cancel-back-link" href="#selected-material">Back to Lesson 14 writing task</a>
    </section>
  );
}

function CancelCultureBackgroundPage() {
  return (
    <section className="full-material writing-material discussion-background-page cancel-culture-background" id="lesson-17-background" lang="en">
      <div className="material-title-row">
        <div><span>LESSON 17 · BACKGROUND READING</span><h2>Understanding Cancel Culture</h2><p className="material-version">Meaning, real cases, and effects on society</p></div>
        <div className="material-actions"><button className="cancel-print-button" onClick={() => printDiscussionWriting("background")}>Print this page</button></div>
      </div>
      <section className="cancel-definition">
        <h3>1. What Is Cancel Culture?</h3>
        <p>Cancel culture is the public withdrawal of support from someone whose words or actions are considered harmful. It can include unfollowing, boycotts, or calls for sponsors to end contracts or broadcasters to remove someone from a programme.</p>
        <p>Key question: <strong>Is this holding someone accountable, or is it excessive punishment?</strong> Not all criticism is cancel culture, and it should be distinguished from government restrictions on expression. <a href="https://www.pewresearch.org/internet/2021/05/19/americans-and-cancel-culture-where-some-see-calls-for-accountability-others-see-censorship-punishment/" target="_blank" rel="noreferrer">Source: Pew Research Center (2021)</a></p>
      </section>
      <section className="cancel-section">
        <h3>2. A Simple Hypothetical Example</h3>
        <p>Imagine a popular creator mocks people with disabilities. Viewers unsubscribe and ask sponsors to stop advertising. Some believe an apology and improved behaviour are enough; others want the creator permanently removed. <strong>This is a hypothetical situation, not a real event.</strong></p>
      </section>
      <section className="cancel-section">
        <h3>3. Real Cases</h3>
        <p className="cancel-caption">Facts are reported events. Discussion points below are possible interpretations, not proof that these cases changed society as a whole.</p>
        <div className="cancel-case-grid">
          <article>
            <h4>Roseanne Barr · United States, 2018</h4>
            <p><strong>What happened:</strong> On 29 May 2018, Barr posted a racist tweet about Valerie Jarrett. After public criticism, ABC cancelled her sitcom <em>Roseanne</em>. Barr apologised.</p>
            <p><strong>Positive perspective:</strong> The decision can signal that fame does not excuse racist behaviour.</p>
            <p><strong>Negative perspective:</strong> Cancelling a whole programme can affect colleagues who did not make the remark.</p>
            <a href="https://abcnews.com/Politics/roseanne-barr-obama-adviser-baby-muslim-brotherhood-planet/story?id=55504982" target="_blank" rel="noreferrer">Source: ABC News · 29 May 2018</a>
          </article>
          <article>
            <h4>James Gunn · United States, 2018–2019</h4>
            <p><strong>What happened:</strong> Disney fired the <em>Guardians of the Galaxy</em> director in 2018 after old offensive tweets resurfaced. He apologised, and cast members supported his return. Disney reinstated him in March 2019.</p>
            <p><strong>Discussion:</strong> How should consequences reflect past behaviour, an apology, and evidence of change?</p>
            <a href="https://www.vanityfair.com/hollywood/2019/03/disney-james-gunn-guardians-of-the-galaxy-3" target="_blank" rel="noreferrer">Source: Vanity Fair · 15 March 2019</a>
          </article>
        </div>
      </section>
      <section className="cancel-section">
        <h3>4. Possible Effects on Society</h3>
        <div className="cancel-table-wrap"><table>
          <thead><tr><th>Positive Effects</th><th>Negative Effects</th></tr></thead>
          <tbody>
            <tr><td><strong>Accountability:</strong> Public pressure can hold celebrities and companies responsible for harmful words or actions.</td><td><strong>Rushed judgement:</strong> Incomplete information or false claims can spread criticism and unfairly harm people.</td></tr>
            <tr><td><strong>Voices of those harmed:</strong> People who experience discrimination can gain attention and support.</td><td><strong>Self-censorship:</strong> Fear of criticism can discourage honest questions and productive discussion.</td></tr>
            <tr><td><strong>Better standards:</strong> Organisations may improve their rules and encourage respectful language.</td><td><strong>Excessive harm:</strong> Harassment or permanent exclusion can reduce opportunities to reflect and improve.</td></tr>
          </tbody>
        </table></div>
        <p className="cancel-caption">These are possible effects; outcomes vary by case. Is the evidence reliable? How serious was the harm? Was the behaviour repeated? Is the response proportionate? Has the person made a sincere effort to change?</p>
      </section>
      <div className="material-actions cancel-print-footer"><button className="cancel-print-button" onClick={() => printDiscussionWriting("background")}>Print this page</button></div>
      <section className="cancel-korean-version" id="lesson-17-background-ko" lang="ko" aria-labelledby="cancel-korean-title">
        <div className="material-title-row">
          <div><span>LESSON 17 · 보충 읽기 자료 · 한국어</span><h2 id="cancel-korean-title">캔슬 컬처 이해하기</h2><p className="material-version">의미, 실제 사례, 사회에 미칠 수 있는 영향</p></div>
        </div>
        <section className="cancel-definition">
          <h3>1. 캔슬 컬처란 무엇인가?</h3>
          <p>캔슬 컬처는 해롭다고 여겨지는 말이나 행동을 한 사람에 대한 지지를 사람들이 공개적으로 철회하는 현상입니다. 팔로우 취소, 불매운동, 후원 기업에 계약 종료를 요구하는 행동, 방송사에 해당 인물을 프로그램에서 하차시키라고 요구하는 행동 등이 포함될 수 있습니다.</p>
          <p>핵심 질문: <strong>잘못에 대한 책임을 묻는 것인가, 아니면 지나친 처벌인가?</strong> 모든 비판이 캔슬 컬처에 해당하는 것은 아닙니다. 또한 정부가 표현을 제한하는 행위와 구분해야 합니다. <a href="https://www.pewresearch.org/internet/2021/05/19/americans-and-cancel-culture-where-some-see-calls-for-accountability-others-see-censorship-punishment/" target="_blank" rel="noreferrer">출처: Pew Research Center (2021)</a></p>
        </section>
        <section className="cancel-section">
          <h3>2. 이해를 돕는 가상 사례</h3>
          <p>인기 콘텐츠 제작자가 장애인을 조롱했다고 가정해 봅시다. 시청자들은 구독을 취소하고 후원 기업에 광고 중단을 요청합니다. 어떤 사람들은 사과와 행동 개선이면 충분하다고 생각하지만, 다른 사람들은 해당 제작자가 영구적으로 퇴출되어야 한다고 주장합니다. <strong>이것은 실제 사건이 아닌 가상 상황입니다.</strong></p>
        </section>
        <section className="cancel-section">
          <h3>3. 실제 사례</h3>
          <p className="cancel-caption">사실은 보도된 사건을 뜻합니다. 아래 토론 관점은 가능한 해석이며, 이 사건들이 사회 전체를 변화시켰다는 증거는 아닙니다.</p>
          <div className="cancel-case-grid">
            <article>
              <h4>로잔 바 · 미국, 2018년</h4>
              <p><strong>사건 내용:</strong> 2018년 5월 29일, 바는 발레리 재럿을 겨냥한 인종차별적 트윗을 게시했습니다. 대중의 비판 이후 ABC는 그녀가 출연한 시트콤 <em>Roseanne</em>을 취소했습니다. 바는 사과했습니다.</p>
              <p><strong>긍정적 관점:</strong> 유명인이라는 이유로 인종차별적 행동이 용인될 수 없다는 메시지를 줄 수 있습니다.</p>
              <p><strong>부정적 관점:</strong> 프로그램 전체를 취소하면 문제의 발언을 하지 않은 동료들에게도 피해가 갈 수 있습니다.</p>
              <a href="https://abcnews.com/Politics/roseanne-barr-obama-adviser-baby-muslim-brotherhood-planet/story?id=55504982" target="_blank" rel="noreferrer">출처: ABC News · 2018년 5월 29일</a>
            </article>
            <article>
              <h4>제임스 건 · 미국, 2018–2019년</h4>
              <p><strong>사건 내용:</strong> 과거의 부적절한 트윗이 다시 주목받자, 디즈니는 2018년 <em>가디언즈 오브 갤럭시</em> 감독인 건을 해고했습니다. 그는 사과했고 출연 배우들은 그의 복귀를 지지했습니다. 디즈니는 2019년 3월 그를 복귀시켰습니다.</p>
              <p><strong>토론:</strong> 과거의 행동, 사과, 변화의 증거를 고려하여 어떤 수준의 책임을 물어야 할까요?</p>
              <a href="https://www.vanityfair.com/hollywood/2019/03/disney-james-gunn-guardians-of-the-galaxy-3" target="_blank" rel="noreferrer">출처: Vanity Fair · 2019년 3월 15일</a>
            </article>
          </div>
        </section>
        <section className="cancel-section">
          <h3>4. 사회에 미칠 수 있는 영향</h3>
          <div className="cancel-table-wrap"><table>
            <thead><tr><th>긍정적 영향</th><th>부정적 영향</th></tr></thead>
            <tbody>
              <tr><td><strong>책임 묻기:</strong> 대중의 압력은 유명인과 기업이 해로운 말이나 행동에 책임을 지도록 할 수 있습니다.</td><td><strong>성급한 판단:</strong> 불완전한 정보나 거짓 주장으로 비판이 확산되어 부당한 피해를 줄 수 있습니다.</td></tr>
              <tr><td><strong>피해자의 목소리:</strong> 차별을 경험한 사람들이 관심과 지지를 얻을 수 있습니다.</td><td><strong>자기 검열:</strong> 비판에 대한 두려움 때문에 솔직한 질문과 생산적인 토론을 피하게 될 수 있습니다.</td></tr>
              <tr><td><strong>기준 개선:</strong> 조직이 규정을 개선하고 타인을 존중하는 언어 사용을 장려할 수 있습니다.</td><td><strong>과도한 피해:</strong> 괴롭힘이나 영구적인 배제는 반성하고 개선할 기회를 줄일 수 있습니다.</td></tr>
            </tbody>
          </table></div>
          <p className="cancel-caption">이러한 영향은 가능성이며, 결과는 사례마다 다릅니다. 증거는 믿을 만한가요? 피해는 얼마나 심각했나요? 행동이 반복되었나요? 대응의 강도는 잘못의 정도에 맞나요? 당사자는 진심으로 변화하려고 노력했나요?</p>
        </section>
      </section>
      <a className="cancel-back-link" href="#selected-material">Back to Lesson 17 writing task</a>
    </section>
  );
}

function NomadicLifestyleStudentModels() {
  return <>
    <section className="writing-sample incorporating-lesson-sample" data-template="1">
      <span>TEMPLATE 1 · DIRECT ANSWER</span>
      <p><strong>I think</strong> a major disadvantage of a nomadic lifestyle is the difficulty of building lasting relationships. <strong>This is because</strong> close friendships usually develop through regular contact and shared experiences. People who move frequently may leave before these relationships become strong. <strong>For example,</strong> a remote worker might join a local sports club and enjoy spending time with the other members. After a few months, however, the worker moves to another city and has to start making friends again. Online messages can help people stay in touch, but they do not provide the same opportunities to spend time together. <strong>As a result,</strong> frequent moves can leave people feeling lonely and without close friends nearby.</p>
    </section>
    <section className="writing-sample incorporating-lesson-sample" data-template="2">
      <span>TEMPLATE 2 · AGREEMENT + ADDITIONAL IDEA</span>
      <p><strong>I believe</strong> a major disadvantage of a nomadic lifestyle is the difficulty of building lasting relationships. <strong>I agree with Kelly’s point that</strong> people may feel disconnected in unfamiliar places. <strong>I would add that</strong> frequent moves can also prevent new friendships from becoming close. <strong>For example,</strong> a remote worker who moves every few months might join a local sports club and start making friends. Before they have enough time to build trust and share experiences, the worker moves away. Keeping in touch online may be difficult because of time differences and busy schedules. <strong>As a result,</strong> the worker may have many casual contacts but few close friends to turn to for support.</p>
    </section>
    <section className="writing-sample incorporating-lesson-sample" data-template="5">
      <span>TEMPLATE 5 · SITUATION FIRST</span>
      <p><strong>When</strong> people move to a different city every few months, <strong>they often</strong> have to build their social lives from the beginning. <strong>For example,</strong> a remote worker might join a local sports club and gradually get to know the other members. Just as these friendships begin to grow, the worker leaves for another city. The same process may happen repeatedly, leaving little time to develop close relationships. <strong>This can lead to</strong> loneliness and a weak sense of belonging. The worker may know many people but have few nearby friends to share everyday experiences with or ask for help. <strong>For this reason, I believe</strong> difficulty maintaining meaningful relationships is a major disadvantage of a nomadic lifestyle.</p>
    </section>
    <section className="writing-sample incorporating-lesson-sample" data-template="6">
      <span>TEMPLATE 6 · TOPIC HOOK</span>
      <p><strong>In today’s globalized world, many people find the idea of living and working in different places attractive.</strong> <strong>However, I believe</strong> a major disadvantage of a nomadic lifestyle is the difficulty of building lasting relationships. <strong>This is because</strong> close friendships usually develop through regular contact and shared experiences. <strong>For example,</strong> a remote worker who joins a local sports club might begin chatting with teammates and meeting them after practice. If the worker moves away a few months later, those shared routines come to an end. Messages and video calls may help, but different schedules can make regular communication difficult. <strong>As a result,</strong> the worker may struggle to maintain close friendships and feel truly connected to a community.</p>
    </section>
  </>;
}

function NomadicLifestyleTeacherGuide() {
  return <section className="incorporating-note-section nomadic-template-guide">
    <span>TEMPLATES 1, 2, 5 &amp; 6</span>
    <h3>Develop the Chosen Disadvantage</h3>
    <ul>
      <li><strong>1 · Direct answer:</strong> name the disadvantage → explain why → give a specific example and details → show the result.</li>
      <li><strong>2 · Agreement + additional idea:</strong> answer → connect to a relevant point from Claire or Kelly → add your explanation → example → result. For example, extend Kelly’s point about connection to lasting friendships, or Claire’s point about support to practical help.</li>
      <li><strong>5 · Situation first:</strong> describe frequent moves and the difficulty they create → give an example → explain its effect → identify the disadvantage in the conclusion.</li>
      <li><strong>6 · Hook first:</strong> introduce the appeal of a nomadic lifestyle → transition to a disadvantage → explain why → example → result.</li>
    </ul>
    <p><strong>Hook for 6:</strong> In today’s globalized world, many people find the idea of living and working in different places attractive. <strong>However, I believe</strong> a major disadvantage of this lifestyle is [chosen disadvantage].</p>
    <p>The hook introduces nomadic life itself. Here, <strong>However</strong> moves from its attraction to a drawback; a counterargument is not needed. Templates 1, 5, and 6 can develop any of the six options directly.</p>
  </section>;
}

function LaterIncorporatingLessonMaterial({ lesson }: { lesson: 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 }) {
  const data = laterIncorporatingLessons[lesson];
  const openingTemplates = data.lesson === 10 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Lucy</u>’s concern, I find <u>Arthur</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Lucy</u>’s concern, I find <u>Arthur</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Lucy</u>’s point may be valid in some ways. However, I believe [your position about alcohol advertising].</>,
      example: <><u>Lucy</u>’s point may be valid in some ways. However, I believe alcohol companies should be allowed to advertise under strict regulations.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Arthur</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 11 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Alana</u>’s concern, I find <u>Mark</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Alana</u>’s concern, I find <u>Mark</u>’s viewpoint more convincing because technology can help preserve traditions.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Alana</u>’s point may be valid in some ways. However, I believe [your position about globalization].</>,
      example: <><u>Alana</u>’s point may be valid in some ways. However, I believe globalization can help cultures preserve their unique traditions.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Mark</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 12 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Damina</u>’s concern, I find <u>Hannah</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Damina</u>’s concern, I find <u>Hannah</u>’s viewpoint more convincing because flexible schedules can improve productivity.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Damina</u>’s point may be valid in some ways. However, I believe [your position about work schedules].</>,
      example: <><u>Damina</u>’s point may be valid in some ways. However, I believe flexible work schedules can improve productivity.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Hannah</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 13 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Mateo</u>’s concern, I find <u>Katie</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Mateo</u>’s concern, I find <u>Katie</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Mateo</u>’s point may be valid in some ways. However, I believe [your position about social media and relationships].</>,
      example: <><u>Mateo</u>’s point may be valid in some ways. However, I believe social media can help people build meaningful relationships.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Katie</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 14 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Edward</u>’s concern, I find <u>Sameer</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Edward</u>’s concern, I find <u>Sameer</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Edward</u>’s point may be valid in some ways. However, I believe [your position about data analytics and privacy].</>,
      example: <><u>Edward</u>’s point may be valid in some ways. However, I believe data analytics can benefit people when strong privacy rules are in place.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Sameer</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 15 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Michael</u>’s concern, I find <u>Ellen</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Michael</u>’s concern, I find <u>Ellen</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Michael</u>’s point may be valid in some ways. However, I believe [your position about sweatshop labor].</>,
      example: <><u>Michael</u>’s point may be valid in some ways. However, I believe businesses should be held to higher ethical standards.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Ellen</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 16 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Elsa</u>’s concern, I find <u>Donovan</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Elsa</u>’s concern, I find <u>Donovan</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Elsa</u>’s point may be valid in some ways. However, I believe [your position about job rotation].</>,
      example: <><u>Elsa</u>’s point may be valid in some ways. However, I believe well-planned job rotation can improve efficiency.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Donovan</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 17 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Olivia</u>’s concern, I find <u>Justin</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Olivia</u>’s concern, I find <u>Justin</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Olivia</u>’s point may be valid in some ways. However, I believe [your position about cancel culture].</>,
      example: <><u>Olivia</u>’s point may be valid in some ways. However, I believe cancel culture can encourage accountability when responses are proportionate.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Justin</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 18 ? [
    {
      title: "Respectful Comparison",
      template: <>While I understand <u>Jasper</u>’s concern, I find <u>Felix</u>’s viewpoint more convincing.</>,
      example: <>While I understand <u>Jasper</u>’s concern, I find <u>Felix</u>’s viewpoint more convincing.</>,
    },
    {
      title: "Acknowledgment + Your Position",
      template: <><u>Jasper</u>’s point may be valid in some ways. However, I believe [your position about the future of rural communities].</>,
      example: <><u>Jasper</u>’s point may be valid in some ways. However, I believe rural communities can attract new residents.</>,
    },
    {
      title: "Agreement + Additional Idea",
      template: <>I agree with <u>Felix</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>,
      example: <>I agree with <u>Sarah</u>’s point about the convenience of online resources. In addition, I think they can help students review difficult lessons at their own pace.</>,
    },
  ] : data.lesson === 19 ? [
    { title: "Respectful Comparison", template: <>While I understand <u>Eva</u>’s concern, I find <u>Toby</u>’s viewpoint more convincing.</>, example: <>While I understand Eva’s concern, I find Toby’s viewpoint more convincing.</> },
    { title: "Acknowledgment + Your Position", template: <><u>Eva</u>’s point may be valid in some ways. However, I believe [your position about teaching methods].</>, example: <>Eva’s point may be valid in some ways. However, I believe experiments help students understand difficult concepts.</> },
    { title: "Agreement + Additional Idea", template: <>I agree with <u>Toby</u>’s point about [the point you agree with]. In addition, I think [your additional idea].</>, example: <>I agree with Toby’s point about firsthand experience. In addition, I think working in laboratory groups can help students practise teamwork.</> },
  ] : null;
  return (
    <>
      <section className={`full-material writing-material discussion-student-page incorporating-lesson-${data.slug}-student${data.lesson >= 10 && data.lesson <= 20 ? " incorporating-one-page-student template-print-safe" : ""}`} id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson {data.lesson} {lesson === 20 ? "(Templates 1, 2, 5 & 6)" : "(Template 1)"}</h2><p className="material-version">{data.subtitle}</p></div>
          <div className="material-actions lesson-four-print-actions">{lesson === 14 && <a href="#lesson-14-background">Additional Study: Understanding Data Analytics</a>}{lesson === 17 && <a href="#lesson-17-background">Cancel Culture: Background &amp; Cases</a>}<button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>
        </div>
        <section className="discussion-professor incorporating-topic"><span>PROFESSOR</span><p>{data.professor}</p></section>
        <div className="discussion-viewpoints discussion-viewpoints-no-clues">
          {data.speakers.map((speaker) => <article key={speaker.name}><span>{speaker.name}</span><p>{speaker.text}</p></article>)}
        </div>
        {lesson === 20 ? <NomadicLifestyleStudentModels /> : <>
        <section className="incorporating-note-section incorporating-template lesson-one-template">
          <span>TEMPLATE 1</span><h3>{openingTemplates ? "Choose One Opening for This Passage" : "Agreement + Counterargument with “However”"}</h3>
          {openingTemplates ? (
            <div className="opening-template-choices">
              {openingTemplates.map((choice, index) => (
                <article className="opening-template-choice" key={choice.title}>
                  <span>CHOICE {index + 1} · {choice.title}</span>
                  <p className="opening-template-sentence"><strong>{choice.template}</strong></p>
                  {index === 2 && <p className="opening-template-example"><b>Example</b> {choice.example}</p>}
                </article>
              ))}
            </div>
          ) : (
            <div className="incorporating-template-grid"><article className="discussion-complete-template"><p>I agree with <strong>[Name]</strong>’s idea. This is because <strong>[reason and explanation]</strong>. For example, <strong>[specific example]</strong>. <strong>[Other Name]</strong> mentions / argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument – solution]</strong>. Therefore, <strong>[conclusion]</strong>.</p></article></div>
          )}
        </section>
        <section className="writing-sample incorporating-lesson-sample"><span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span><p>{data.studentSample}</p></section>
        </>}
        <div className="student-print-footer"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>
      </section>

      {lesson === 14 && <DataAnalyticsBackgroundPage />}
      {lesson === 17 && <CancelCultureBackgroundPage />}

      <section className={`full-material writing-material discussion-teacher-page incorporating-lesson-${data.slug}-teacher${data.lesson >= 10 && data.lesson <= 20 ? " template-print-safe" : ""}`}>
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson {data.lesson} {lesson === 20 ? "(Templates 1, 2, 5 & 6)" : "(Template 1)"}</h2><p className="material-version">{lesson === 20 ? "Teacher Clues: Six Possible Disadvantages" : "Teacher Clues for Each Side"}</p></div>
          <div className="material-actions"><button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button></div>
        </div>
        {lesson === 20 && <section className="discussion-professor"><span>DR. ACHEBE · FULL TOPIC QUESTION</span><p>{data.professor}</p></section>}
        {lesson === 19 && <><section className="discussion-professor"><span>PROFESSOR · FULL TOPIC QUESTION</span><p>{data.professor}</p></section><section className="incorporating-note-section"><h3>Understanding the Task</h3><p>Students may choose questioning and answering, problem-solving, or experiments. They should state which method is most effective and explain why. Eva supports questioning; Toby supports experiments. The student model uses Choice 1; the teacher model uses Choice 2.</p></section></>}
        <div className="section-heading"><span>TEACHER CLUES</span><h3>{lesson === 20 ? "Choose a Disadvantage to Develop" : "Ideas students can use"}</h3></div>
        <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
          {data.teacherSides.map((side) => <article key={side.label}><span>{side.label}</span><h3>{side.heading}</h3><ul>{side.clues.map((clue) => <li key={clue}>{lesson === 20 ? <><strong>{clue.slice(0, clue.indexOf(":") + 1)}</strong>{clue.slice(clue.indexOf(":") + 1)}</> : clue}</li>)}</ul></article>)}
        </div>
        {lesson === 20 && <NomadicLifestyleTeacherGuide />}
        <section className="writing-sample incorporating-lesson-sample"><span>TEACHER MODEL ESSAY</span><p>{data.teacherModel}</p></section>
      </section>
    </>
  );
}

function TemplateLessonPrintBar({ lesson }: { lesson: 21 | 22 }) {
  return <div className="template-lesson-print-bar" role="group" aria-label={`Print Lesson ${lesson}`}>
    <strong>Print Lesson {lesson}</strong>
    <div>
      <button type="button" onClick={() => printDiscussionWriting("student")}>Print student page</button>
      <button type="button" onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
    </div>
  </div>;
}

function TemplateTwoOpeningChoices({ lesson }: { lesson: 21 | 22 }) {
  const choices = lesson === 21 ? [
    { title: "Agreement + Develop a Reason", template: <>I agree with <u>John</u>’s point about [the factor]. This is because [explanation].</>, example: <>I agree with John’s point about public services. This is because prevention can protect people before they become seriously ill.</> },
    { title: "Acknowledgment + Your Position", template: <><u>Lisa</u>’s point may be valid in some ways. However, I believe that [your position about longer life expectancies].</>, example: <>Lisa’s point may be valid in some ways. However, I believe that wider access to preventive care has been a major reason for longer lives.</> },
    { title: "Agreement + Additional Idea", template: <>I agree with <u>Lisa</u>’s point about [the point you agree with]. In addition, I think [another factor].</>, example: <>I agree with Lisa’s point about medical advances. In addition, I think public health education helps people develop habits that support a longer life.</> },
  ] : [
    { title: "Respectful Comparison", template: <>While I understand <u>David</u>’s concern, I find <u>Cara</u>’s viewpoint more convincing.</>, example: <>While I understand David’s concern, I find Cara’s viewpoint more convincing because cleaner vehicles are becoming more widely available.</> },
    { title: "Acknowledgment + Your Position", template: <><u>David</u>’s point may be valid in some ways. However, I believe that [your prediction about transportation].</>, example: <>David’s point may be valid in some ways. However, I believe that electric vehicles will become more common.</> },
    { title: "Agreement + Additional Idea", template: <>I agree with <u>Cara</u>’s point about [the point you agree with]. In addition, I think [your additional reason].</>, example: <>I agree with Cara’s point about the transition to alternative vehicles. In addition, I think lower running costs could encourage more people to choose electric cars.</> },
  ];
  return <section className="incorporating-note-section incorporating-template lesson-one-template">
    <span>TEMPLATE 2 · REFERENCE-BASED</span><h3>Choose One Opening for This Passage</h3>
    <div className="opening-template-choices">
      {choices.map((choice, index) => <article className="opening-template-choice" key={choice.title}>
        <span>CHOICE {index + 1} · {choice.title}</span>
        <p className="opening-template-sentence"><strong>{choice.template}</strong></p>
        {index === 2 && <p className="opening-template-example"><b>Example</b> {choice.example}</p>}
      </article>)}
    </div>
  </section>;
}

function TemplateTwoLesson22Material() {
  const professor = <>When asked about the future of transportation, people have different ideas about what we’ll eventually see on our roads. Some believe electric and hydrogen-powered cars will soon fill the streets. But others imagine a world where the majority of drivers continue to use vehicles that run on fossil fuels. What do you think the future of transportation is? Will we continue to rely on fossil fuels, or will another type of vehicle take over? Please explain why you think so.</>;
  const speakers = [
    { name: "DAVID", text: "We’ll be driving fossil-fuel vehicles for many years to come. Despite the large number of electric models available today, 92 percent of cars on the road rely on fossil fuels. Fossil fuels are relatively cheap, making them the most economical choice for many people. So people are hesitant to purchase another type of vehicle because of concerns about increased costs." },
    { name: "CARA", text: "I think that fossil-fuel vehicles will disappear, whether people want them to or not. Many countries have pledged to phase out the sale of these cars by 2035 or 2040. People will have no choice but to purchase alternative vehicles. Plus, we’re running out of oil, so we need to find other options." },
  ];
  const template = <><strong>[Name]’s point may be valid in some ways. However, I believe that</strong> [your position]. <strong>This is because</strong> [reason]. <strong>Recent reports show that</strong> [relevant evidence]. <strong>This suggests that</strong> [explanation of the evidence]. <strong>[Name] mentions that</strong> [opposing concern]. <strong>However,</strong> [response to that concern]. <strong>Therefore,</strong> [conclusion].</>;
  const model = <><strong><u>David</u>’s point may be valid in some ways. However, I believe that</strong> electric vehicles will become more common in the future. <strong>This is because</strong> more people are choosing cleaner forms of transportation. <strong>Recent reports show that</strong> electric vehicle sales have been increasing around the world. <strong>This suggests that</strong> consumers are gradually moving away from fossil-fuel cars. <strong><u>David</u> mentions that</strong> people are hesitant to buy alternative vehicles because of concerns about increased costs. <strong>However,</strong> buyers can consider running costs as well as the purchase price, and lower charging and maintenance expenses may make some electric vehicles more economical over time. <strong>Therefore,</strong> I believe electric vehicles will play a much larger role in the future.</>;
  return <>
    <section className="full-material writing-material discussion-student-page incorporating-lesson-twenty-two-student incorporating-one-page-student template-print-safe" id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 22 (Template 2)</h2><p className="material-version">The Future of Transportation</p></div><div className="material-actions"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div></div>
      <TemplateLessonPrintBar lesson={22} />
      <section className="discussion-professor incorporating-topic"><span>PROFESSOR</span><p>{professor}</p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">{speakers.map(s => <article key={s.name}><span>{s.name}</span><p>{s.text}</p></article>)}</div>
      <TemplateTwoOpeningChoices lesson={22} />
      <section className="writing-sample incorporating-lesson-sample"><span>STUDENT SAMPLE ESSAY · TEMPLATE 2</span><p>{model}</p></section>
      <div className="student-print-footer"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>
    </section>
    <section className="full-material writing-material discussion-teacher-page incorporating-lesson-twenty-two-teacher template-print-safe">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 22 (Template 2)</h2><p className="material-version">The Future of Transportation · Teacher Guide</p></div><div className="material-actions"><button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button></div></div>
      <section className="discussion-professor"><span>PROFESSOR · FULL TOPIC QUESTION</span><p>{professor}</p></section>
      <section className="incorporating-note-section"><h3>Understanding the Task</h3><p>Predict which type of vehicle will become more common and explain why. David emphasizes affordability and the continued use of fossil-fuel vehicles. Cara emphasizes the transition to alternatives. Students can predict a gradual transition rather than the immediate disappearance of gasoline cars.</p></section>
      <div className="section-heading"><span>TEACHER CLUES</span><h3>Ideas students can use</h3></div>
      <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
        <article><span>DAVID’S SIDE</span><h3>Fossil-fuel vehicles will remain common</h3><ul><li>People may keep their current cars for many years.</li><li>Purchase price can matter more than possible long-term savings.</li><li>Drivers without convenient charging may prefer familiar vehicles.</li><li>Counterargument: policy targets do not mean every existing car will immediately disappear.</li></ul></article>
        <article><span>CARA’S SIDE</span><h3>Alternative vehicles will become more common</h3><ul><li>Demand for cleaner transportation can encourage a gradual transition.</li><li>A wider choice of models can attract different buyers.</li><li>Compare purchase price with charging, fuel, and maintenance costs.</li><li>Counterargument: a higher initial price does not always mean a higher total cost.</li></ul></article>
      </div>
      <section className="writing-sample incorporating-lesson-sample"><span>TEACHER MODEL ESSAY</span><p>{model}</p></section>
      <section className="incorporating-note-section"><span>TEMPLATE 2 · REFERENCE-BASED</span><h3>Response Structure</h3><p>{template}</p></section>
      <section className="incorporating-note-section"><h3>Teaching Notes</h3><p>The counterargument answers David’s actual concern about costs. Explain how the evidence supports the prediction instead of simply repeating it. The percentage and policy dates above are claims in the supplied discussion material. For students’ own essays, use “Recent reports show that” only with an identifiable report; do not invent statistics or sources.</p></section>
    </section>
  </>;
}

const laterAcademicDiscussionLessons = {
  23: {
    "title": "School Security",
    "professor": "School safety is receiving a good amount of media coverage. Over the next couple of classes, we are going to be looking at the issue of violence in elementary and secondary schools. So, as an introduction to that topic, I want to know what you think about a police presence on school campuses. Should school districts hire law enforcement officers to patrol their campuses? Why or why not?",
    "professorName": "PROFESSOR",
    "speakers": [
        {
            "name": "NACY",
            "text": "We all want a safe learning environment for children in school, and I think that a police presence goes a long way toward deterring potential threats. Just seeing the police on campus probably discourages violence. Also, if something does happen, the response time is much faster with law enforcement already on site."
        },
        {
            "name": "JACK",
            "text": "I think that having law enforcement officers on school campuses creates a hostile school environment. Many students and teachers are uncomfortable with their presence, especially people of color who have had unpleasant interactions with police in their neighborhoods. Besides that, some officers can become overly aggressive and can actually escalate an encounter. I would rather see other measures to keep everyone safe."
        }
    ],
    "essayLabel": "PRACTICE MODEL · CREATED FOR THIS LESSON",
    "essay": "In my opinion, schools should prioritize counselors and trained school staff instead of routinely stationing police officers on campus. I agree with Jack that students need to feel comfortable in their learning environment. I would add that safety also depends on students being willing to report problems. For example, if a student notices repeated threats in a class group chat, a trusted counselor could encourage that student to speak up and help the school respond before the conflict becomes more serious. Nacy makes a reasonable point that officers on campus can respond quickly to emergencies. However, schools can establish clear emergency procedures and work closely with local police without involving officers in everyday discipline. This approach could protect students while preserving trust between them and the adults responsible for their education.",
    "clues": [
        "Support Nacy: explain how an officer already on campus could respond quickly to a serious emergency.",
        "Support Nacy: consider whether a visible police presence could discourage potential threats.",
        "Support Jack: explain how fear of harsh treatment could prevent students from asking adults for help.",
        "Support Jack: consider counselors, trained school staff, and clear reporting procedures as alternatives.",
        "Distinguish everyday student discipline from serious emergencies. Explain when police involvement would be appropriate.",
        "Acknowledge the opposing concern, then explain why your approach could address it. Use hypothetical examples rather than invented statistics."
    ]
},
  24: {
    title: "Economic Growth vs. the Environment",
    professor: "Today, we’re going to talk about the debate between economic growth and protecting the environment. Economic growth creates new jobs and gives people money they can use to improve their lives. On the other hand, if we protect the environment, it can be enjoyed both by ourselves and future generations. If you had to choose between prioritizing economic growth or protecting the environment, which one would you choose? Why?",
    professorName: "MS. DAUGHTY",
    speakers: [
      { name: "ALEX", text: "I would prioritize the environment. We only have one planet, and if we don’t take care of it, we won’t have pleasant lives in the future. Economic growth can be important, but not at the expense of the environment. I think we need to shift toward investing in renewable energy and promoting environmentally friendly technologies. We’ll all live much healthier lives if the world around us is clean." },
      { name: "MEGGIE", text: "While I agree with Alex that environmental sustainability is important, I think that economic growth is the only way to solve many of the social and economic problems we face. We need a strong economy to create jobs, reduce poverty, and improve standards of living. Not only that, but when companies grow stronger and more profitable, they can develop new technologies that solve our environmental problems." },
    ],
    essayLabel: "SAMPLE ESSAY 1 · PRIORITIZE THE ENVIRONMENT",
    essay: "This is a challenging topic, but I think we should prioritize the environment at this time. I strongly agree with Alex’s idea that our lives will be unpleasant if we focus entirely on economic growth. I would add that if the environment is damaged by industrial development, we’ll all be more likely to suffer from ailments like cancer and lung disease. These sorts of illnesses can be a real strain on our medical systems. Meggie raised the relevant point that it’s possible profitable companies will someday solve our problems using new technology, but she doesn’t mention that it might arrive far too late to be useful. For example, it could take decades for an innovative company to create a source of clean energy.",
    teacherSides: [
      {
        "label": "ALEX · PRIORITIZE THE ENVIRONMENT",
        "heading": "Alex’s Side",
        "clues": [
          "protect clean air and water for current and future generations",
          "reduce illnesses linked to industrial pollution",
          "preserve forests, wildlife, and natural resources",
          "avoid environmental damage that is costly or impossible to reverse",
          "support renewable energy and environmentally friendly industries",
          "address urgent damage instead of waiting for future technology"
        ]
      },
      {
        "label": "MEGGIE · PRIORITIZE ECONOMIC GROWTH",
        "heading": "Meggie’s Side",
        "clues": [
          "create jobs and give families a more stable income",
          "reduce poverty and improve living standards",
          "raise tax revenue for schools, hospitals, and public services",
          "fund research into cleaner technology",
          "help businesses afford more efficient equipment",
          "combine economic development with clear environmental safeguards"
        ]
      }
    ],
  },
  25: {
    title: "City Spending",
    professor: "City governments have a responsibility to improve residents’ quality of life. What strategy should they use to do this, and why is it important?",
    professorName: "PROFESSOR",
    speakers: [
      { name: "MATIA", text: "I think investing in infrastructure should be the main priority for every local government. This could include repairing roads and bridges, expanding public transportation, and improving access to clean water and sanitation. Good infrastructure makes it easier for residents to get around and attracts new businesses. It can also help prevent serious accidents." },
      { name: "TOM", text: "While I agree that infrastructure is important, I think social programs should also be a major focus. The government could invest in education, affordable housing, and health care to address poverty, inequality, and access to basic needs. These services can improve people’s well-being and benefit everyone, unlike a road used only by people who drive." },
    ],
    essayLabel: "SAMPLE ESSAY · FUNDING EDUCATION",
    essay: "In my opinion, the government should help people by providing more funding for education. I don’t just mean that they should spend more on schools. In fact, I think that they should also spend money on adult education. Nowadays, a lot of people have a hard time finding regular employment, but if they have access to training programs that improve their skills, they might have more success in the job market. Cities with higher employment rates have happier people and lower crime rates, so I think this approach is a wise one. Although it’s true that governments already spend a lot on education, investing even more in this area will help a wide range of citizens.",
    teacherSides: [
      {
        "label": "OPTION 1 · INFRASTRUCTURE",
        "heading": "Roads, Transport & Utilities",
        "clues": [
          "repair unsafe roads and bridges",
          "expand reliable and affordable public transportation",
          "improve access to clean water and sanitation",
          "reduce travel time between homes, schools, and workplaces",
          "help local businesses move goods and reach customers",
          "make public spaces easier to use for people with disabilities"
        ]
      },
      {
        "label": "OPTION 2 · EDUCATION",
        "heading": "Schools & Adult Job Training",
        "clues": [
          "improve schools, learning materials, and teacher support",
          "provide affordable adult education and job training",
          "help unemployed residents develop practical skills",
          "offer language and digital skills courses",
          "connect training programs with local job opportunities",
          "help residents qualify for more stable employment"
        ]
      },
      {
        "label": "OPTION 3 · AFFORDABLE HOUSING",
        "heading": "Stable & Safe Homes",
        "clues": [
          "increase access to affordable rental housing",
          "reduce the pressure of high housing costs on families",
          "repair unsafe homes and improve basic living conditions",
          "help residents live closer to schools and workplaces",
          "support people at risk of homelessness",
          "give families greater stability for work and education"
        ]
      },
      {
        "label": "OPTION 4 · HEALTH CARE",
        "heading": "Accessible Health Services",
        "clues": [
          "expand affordable local clinics",
          "make preventive care and health checks easier to access",
          "support residents who cannot afford treatment",
          "provide mental health services in the community",
          "improve access to care for older adults and people with disabilities",
          "help residents address health problems before they become more serious"
        ]
      }
    ],
  },
  26: {
    title: "Artificial Intelligence",
    professor: "Companies are spending enormous amounts of money to develop artificial intelligence. Is AI a dangerous technology that will harm society overall, or a powerful tool that will improve people’s lives?",
    professorName: "DR. MARTIN",
    speakers: [
      { name: "MEGAN", text: "Personally, I think AI is a threat. As it advances, many jobs may become automated, leaving people without work and increasing income inequality. AI systems could also be biased or used to discriminate against certain groups. We need to ensure that AI is developed responsibly, so I think it is best to slow down." },
      { name: "DAVID", text: "I disagree with Megan. AI has the potential to solve many problems, from climate change to disease. It can also help people make better decisions by analyzing large amounts of data and identifying patterns humans may miss. That said, I agree that AI must be developed and used responsibly." },
    ],
    essayLabel: "SAMPLE ESSAY 2 · AI’S EFFECT ON EDUCATION",
    essay: "No one can predict the future with absolute certainty, but I am pretty sure that AI will cause a lot of problems in the long run. For instance, think about the effect it will have on education. We’ve already heard that many university students are using artificial intelligence to cheat on their assignments. It is almost impossible for teachers to detect when an essay has been written by an AI bot, so some students have stopped writing their papers themselves. Students are also using AI to do math assignments and write computer code. While I’m sure that no one in this class is dishonest, we cannot ignore the overall trend.",
    teacherSides: [
      {
        "label": "MEGAN · AI MAY HARM SOCIETY",
        "heading": "Megan’s Side",
        "clues": [
          "replace some jobs and force workers to learn new skills",
          "increase inequality when benefits reach only a few companies",
          "repeat unfair patterns found in training data",
          "make convincing false information easier to produce",
          "reduce students’ own practice when AI completes their assignments",
          "make people rely on outputs they have not checked"
        ]
      },
      {
        "label": "DAVID · AI CAN IMPROVE PEOPLE’S LIVES",
        "heading": "David’s Side",
        "clues": [
          "analyze large amounts of data to find useful patterns",
          "support medical research and help professionals compare information",
          "automate repetitive tasks and save time",
          "help people with disabilities through accessible tools",
          "provide learning support tailored to individual needs",
          "combine useful applications with human oversight and clear rules"
        ]
      }
    ],
  },
  27: {
    title: "Grading Students",
    professor: "Grades can measure students’ progress, but some people argue that they focus too much on performance and do not show students’ overall abilities. Should students receive grades? Why?",
    professorName: "DR. JACKSON",
    speakers: [
      { name: "LILA", text: "I think students should not receive grades. Grades create a needlessly competitive environment and can make students feel that they are valued only for their academic performance. Instead, teachers should give personal feedback that helps students understand what to improve and how to do so." },
      { name: "JAKE", text: "I believe grades are the only way for students to understand how well they are doing and to motivate them to work harder. Without grades, there is no way to measure progress or identify areas for improvement. Grades also prepare students for a world where adults are judged based on their performance." },
    ],
    essayLabel: "SAMPLE ESSAY 1 · GRADES AS GUIDANCE",
    essay: "While I appreciate Lila’s point of view, I believe that children should be given grades on a regular basis. Even young kids want to improve academically, and grades help them do so. Students know that they must develop strong academic skills if they want to achieve their goals in life. Grades indicate their current skill levels and tell them whether they should change how they approach their studies. For instance, a student who receives a fantastic grade in math and a poor grade in science will know to spend more of their free time studying science. In contrast, a student who hasn’t received any grades will have no idea what to focus on.",
    teacherSides: [
      {
        "label": "LILA · REPLACE GRADES WITH FEEDBACK",
        "heading": "Lila’s Side",
        "clues": [
          "reduce stress caused by constant comparison",
          "encourage curiosity instead of studying only for scores",
          "recognize effort and improvement beyond one test result",
          "use personal feedback to explain specific strengths and weaknesses",
          "give students clear suggestions for their next steps",
          "use projects and portfolios to show a wider range of abilities"
        ]
      },
      {
        "label": "JAKE · KEEP GRADES",
        "heading": "Jake’s Side",
        "clues": [
          "give students a clear indication of their current progress",
          "help students identify subjects that need more attention",
          "motivate students to work toward specific goals",
          "help parents and teachers notice difficulties",
          "track changes in performance over time",
          "combine grades with feedback so students know how to improve"
        ]
      }
    ],
  },
  28: {
    title: "Online Classes",
    professor: "Many universities now let students take classes from home instead of attending in person. What do you think is the most significant impact of online classes? Why?",
    professorName: "DR. FERRIS",
    speakers: [
      { name: "JACK", text: "Online classes make education more accessible. They reduce commuting time and costs and give students more flexibility. They can also help students with disabilities or those who live far away from campus. Online learning makes education possible for people who may not be able to attend in person." },
      { name: "EMILY", text: "Online classes can cause people to learn less. Students benefit from the energy and engagement of being in the same space as classmates and instructors. In-person classes also make it easier to build relationships and collaborate. We learn from personal connections as well as lectures and textbooks." },
    ],
    essayLabel: "SAMPLE ESSAY 1 · ACADEMIC INTEGRITY",
    essay: "While there are certainly some advantages of online learning, I think its biggest impact is that it makes people more likely to cheat on their assignments. When we study on campus, we can easily access resources like an academic library or a science lab. We can also schedule meetings with professors or other experts who work on campus. That makes it easier to complete our assignments by ourselves. In contrast, when we study entirely at home, it can be difficult to access helpful resources. Consequently, some people might feel they have no choice but to plagiarize content online or use AI to complete their essays. I think some people who study at home do this just to keep up with their peers on campus.",
    teacherSides: [
      {
        "label": "JACK · ACCESS TO EDUCATION",
        "heading": "Access, Flexibility & Cost",
        "clues": [
          "allow students to attend from distant locations",
          "reduce commuting time and transportation costs",
          "help learners balance study with work or family responsibilities",
          "offer access to courses that are unavailable locally",
          "make participation easier for some students with mobility limitations",
          "allow flexible review when recorded lessons are available"
        ]
      },
      {
        "label": "EMILY · LEARNING AND INTERACTION",
        "heading": "Engagement & Collaboration",
        "clues": [
          "reduce spontaneous conversations with classmates and instructors",
          "make it harder to stay focused in a distracting home environment",
          "limit hands-on activities that need specialist equipment",
          "make group work harder when students rarely meet",
          "require students to manage their own time and motivation",
          "compare these challenges with discussion sessions and teacher support"
        ]
      },
      {
        "label": "ANOTHER OPTION · ACADEMIC INTEGRITY",
        "heading": "Independent Work & Cheating",
        "clues": [
          "make unsupervised assessment harder to monitor",
          "create more opportunities to copy online answers",
          "allow students to submit AI-generated work as their own",
          "reduce independent practice when outside tools do the work",
          "connect limited access to learning support with pressure to seek shortcuts",
          "consider oral checks, process-based tasks, and clear rules for AI use"
        ]
      }
    ],
  },
} as const;

function LaterAcademicDiscussionLessonMaterial({ lesson }: { lesson: keyof typeof laterAcademicDiscussionLessons }) {
  const item = laterAcademicDiscussionLessons[lesson];
  const openEndedLesson = lesson === 25 || lesson === 28 ? lesson : null;
  const openEndedTemplateLabel = "Templates 1, 2 & 6";
  return <>
    <section className={`full-material writing-material discussion-student-page template-print-safe${lesson === 28 ? " lesson-28-one-page-student" : ""}`} id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>{lesson === 23 ? item.title : `Lesson ${lesson} (${openEndedLesson ? openEndedTemplateLabel : "Template 1"})`}</h2><p className="material-version">{item.title}</p></div><div className={lesson <= 28 ? "material-actions discussion-page-print-actions" : "material-actions"}><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div></div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then write a response that contributes to the discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor"><span>{item.professorName}</span><p>{item.professor}</p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">{item.speakers.map(s => <article key={s.name}><span>{s.name}</span><p>{s.text}</p></article>)}</div>
      {openEndedLesson ? <OpenEndedStudentModels lesson={openEndedLesson} /> : <section className="writing-sample"><span>{item.essayLabel}</span><p>{item.essay}</p></section>}
      {lesson <= 27 && <div className="student-print-footer"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>}
    </section>
    <section className="full-material writing-material discussion-teacher-page template-print-safe">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>{lesson === 23 ? item.title : `Lesson ${lesson}${openEndedLesson ? ` (${openEndedTemplateLabel})` : ""} · ${item.title}`}</h2></div><div className={lesson <= 28 ? "material-actions discussion-page-print-actions" : "material-actions"}><button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button></div></div>
      <section className="discussion-professor"><span>{item.professorName} · FULL TOPIC QUESTION</span><p>{item.professor}</p></section>
      {openEndedLesson ? <OpenEndedTeacherClues lesson={openEndedLesson} /> : (
      <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
        {"teacherSides" in item ? item.teacherSides.map(side => <article key={side.label}><span>{side.label}</span><h3>{side.heading}</h3><ul>{side.clues.map(clue => <li key={clue}>{clue}</li>)}</ul></article>) : <article><span>TEACHER CLUES</span><h3>Ideas students can use</h3><ul>{item.clues.map(clue => <li key={clue}>{clue}</li>)}</ul></article>}
      </div>
      )}
      <section className="writing-sample incorporating-lesson-sample"><span>TEACHER MODEL ESSAY · {item.essayLabel}</span><p>{item.essay}</p></section>
      {lesson <= 27 && <div className="student-print-footer"><button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button></div>}
    </section>
    {lesson === 24 && <div className="lesson-24-print-bar" aria-label="Lesson 24 print options"><button onClick={() => printDiscussionWriting("student")}>🖨 Print student page</button><button onClick={() => printDiscussionWriting("teacher")}>🖨 Print teacher’s page</button></div>}
  </>;
}

function TemplateTwoLesson21Material() {
  const professor = <>Life expectancies are increasing all over the world nowadays. Some of you probably know someone who is more than 100 years old. Before our next class, I want you to consider the following question: what factors do you think have contributed to the increase in life expectancies? Is it due to advances in medical technology, changes in lifestyle habits, or something else entirely?</>;
  const speakers = [
    { name: "LISA", text: "I think the main reason why people are living longer nowadays is recent advances in medical technology. Modern medicine has enabled us to better treat and manage chronic illnesses, and there have been major breakthroughs in areas such as cancer treatment and organ transplantation. As a result, people are able to live longer with diseases that may have been fatal in the past. Not only that, but they can live more rewarding and fulfilling lives." },
    { name: "JOHN", text: "While medical technology has certainly played a role, I think improvements in government services have been just as important. We now have access to clean drinking water, sanitation systems, and free vaccines that have dramatically reduced health problems. In the past, people didn’t have access to any of these things. Additionally, public health campaigns have helped educate people about healthy habits such as exercise and healthy eating, and about the dangers of smoking." },
  ];
  const studentModel = "In my opinion, new scientific discoveries are the main reason we live longer nowadays. New technology also makes it a lot easier for doctors to deliver those treatments. In many cases, doctors can assist patients over the internet, even from miles away. That wasn’t possible when may parents were young. Back then the average life expectancy was much lower than it is now. It’s certainly true that public campaigns about healthy eating and exercise have improved our lives, but people actually have less healthy diets and get less exercise than they did in the past. Despite that, they still live longer lives. For example, although children are less likely to have physical education classes or play outside nowadays, they still suffer from fewer disease than in the past.";
  const teacherModel = "A lot of things impact how long we live, but I’m fairly sure that our longevity is mainly due to improved government services. In the past it was normal for people to go decades without getting a regular checkup, but nowadays local authorities encourage people to get checked out by a doctor on an annual basis. While individuals are certainly more likely to be diagnosed with life-threatening disease nowadays, early detention means that they are also more likely to be cured. I think health care services like this will continue to be well-funded in the future, so our life spans might get even longer.";
  return <>
    <section className="full-material writing-material discussion-student-page incorporating-lesson-twenty-one-student incorporating-one-page-student template-print-safe" id="selected-material">
      <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 21 (Templates 1, 2 &amp; 6)</h2><p className="material-version">Longevity: Why Are People Living Longer?</p></div><div className="material-actions"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div></div>
      <section className="discussion-professor incorporating-topic"><span>DR. POLLEN</span><p>{professor}</p></section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">{speakers.map(s => <article key={s.name}><span>{s.name}</span><p>{s.text}</p></article>)}</div>
      <OpenEndedStudentModels lesson={21} />
      <div className="student-print-footer"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>
    </section>
    <section className="full-material writing-material discussion-teacher-page incorporating-lesson-twenty-one-teacher template-print-safe">
      <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL ACADEMIC DISCUSSION</span><h2>Lesson 21 (Templates 1, 2 &amp; 6)</h2><p className="material-version">Longevity: Why Are People Living Longer? · Teacher Guide</p></div><div className="material-actions"><button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button></div></div>
      <section className="discussion-professor"><span>DR. POLLEN · FULL TOPIC QUESTION</span><p>{professor}</p></section>
      <OpenEndedTeacherClues lesson={21} />
      <section className="writing-sample incorporating-lesson-sample"><span>ORIGINAL MODEL ESSAY · SAMPLE ESSAY 1</span><p>{studentModel}</p></section>
      <section className="writing-sample incorporating-lesson-sample"><span>ORIGINAL MODEL ESSAY · SAMPLE ESSAY 2</span><p>{teacherModel}</p></section>
    </section>
  </>;
}

function UniversitySpendingWritingMaterial() {
  const originalModel = "In my opinion, universities should spend more money on academic facilities. I’m convinced that they also help schools recruit the best possible students, which improves their whole academic environment. Everyone enjoys classes a lot when their classmates are intelligent and devoted to their studies, so this seems like an obvious choice to make. Mike raised the relevant point that athletic events bring people close together, but he didn’t mention that there are other ways to do that which are much more affordable. For example, organizing a campus festival is a more cost-effective way to help students bond than funding an entire football team.";
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=university-spending#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelector(".material-actions")?.remove();
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL WRITING</span>
          <h2>Lesson 23 – University Spending</h2>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then write a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Funding for education is a really hot topic nowadays, so today we’re going to talk about how universities use their limited resources. In the discussion board, please respond to the following question: <strong>Should universities prioritize funding academic facilities like libraries, or is it okay to spend just as much money on sports and athletic programs?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>RACHEL</span>
          <p>I think universities should prioritize funding for libraries. Libraries are essential for academic research, and they provide students with access to information and resources that they might not have otherwise. Investing in libraries can also help attract and retain the most talented professors, which can ultimately benefit the universities as a whole. Sports, on the other hand, appeal to just a few people.</p>
        </article>
        <article>
          <span>MIKE</span>
          <p>While I agree that libraries are important, I think that sports programs should also be a priority for universities. Sports can bring the campus community together, even if that just means they attend sports and cheer for their favorite athletes. Meanwhile, among the athletes themselves, sports promote teamwork and leadership skills. Additionally, successful sports programs can generate revenue for the university and boost its reputation.</p>
        </article>
      </div>
      <section className="writing-sample">
        <span>SAMPLE ESSAY · PRIORITIZE ACADEMIC FACILITIES</span>
        <p>{originalModel}</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAY · TOEFL WRITING</span>
          <h2>Lesson 23 – University Spending</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essay</button>
      </div>
      <p className="instructions">Use the original model after students have completed the student page. It develops a position, supports the reason, and responds to the opposing view.</p>
      <section className="writing-sample">
        <span>ORIGINAL SAMPLE ESSAY · PRIORITIZE ACADEMIC FACILITIES</span>
        <p>{originalModel}</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING</span>
          <h2>Lesson 23 – University Spending – Teacher’s Clues &amp; Useful Expressions</h2>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues">
        <article>
          <span>RACHEL · PRIORITIZE ACADEMIC FACILITIES</span>
          <h3>Other Clues for Rachel’s Opinion</h3>
          <ul>
            <li>Libraries give all students access to books, journals, databases, technology, and quiet study spaces.</li>
            <li>Better academic facilities can improve research and the overall quality of education.</li>
            <li>Strong libraries and laboratories may attract talented students and professors.</li>
            <li>Academic resources benefit the whole student body, while expensive athletic programs directly serve fewer students.</li>
          </ul>
        </article>
        <article>
          <span>MIKE · SUPPORT ATHLETIC PROGRAMS</span>
          <h3>Other Clues for Mike’s Opinion</h3>
          <ul>
            <li>Sports create school spirit and bring students, staff, alumni, and local supporters together.</li>
            <li>Student athletes develop teamwork, discipline, leadership, time-management skills, and healthy habits.</li>
            <li>Successful teams can attract applicants and strengthen the university’s public reputation.</li>
            <li>Ticket sales, sponsorships, broadcasts, and alumni donations may generate revenue for the university.</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important consideration is that …</li>
              <li>This should be a priority because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, investing in ___ can …</li>
              <li>This gives students access to …</li>
              <li>As a result, the university can …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, there are more cost-effective ways to …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>prioritize / allocate funding for academic facilities</li>
              <li>provide access to academic resources</li>
              <li>strengthen the campus community / promote school spirit</li>
              <li>generate revenue / boost the university’s reputation</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab6-sample">
        <span>ORIGINAL SAMPLE ESSAY · GOOGLE DOC</span>
        <p>{originalModel}</p>
      </section>
    </section>
    </>
  );
}

function AnimalsInZoosWritingMaterial() {
  const studentModel = "I agree with David’s opinion. He mentions that zoos do not give animals enough space. For example, when I visited a zoo with my family, I saw killer whales living in a very small enclosure. They repeatedly struck their heads against the wall, which appeared to be a sign of stress. Kim argues that zoos provide opportunities to learn about animals. However, zoos are not always the best places for education because visitors cannot observe animals hunting, roaming, or behaving naturally. Documentaries can show animals in their real habitats and provide more detailed information about their diets, social behavior, and survival skills.";
  const [copied, setCopied] = useState(false);
  const [pageCopied, setPageCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=animals-in-zoos#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const copyStudentPage = async () => {
    const page = document.querySelector<HTMLElement>(".discussion-student-page");
    if (!page) return;
    const pageCopy = page.cloneNode(true) as HTMLElement;
    pageCopy.querySelectorAll(".material-actions, .student-print-footer").forEach(element => element.remove());
    const text = pageCopy.innerText.replace(/\n{3,}/g, "\n\n").trim();
    await navigator.clipboard.writeText(text);
    setPageCopied(true);
    window.setTimeout(() => setPageCopied(false), 2000);
  };
  return (
    <>
    <section className="full-material writing-material discussion-student-page incorporating-lesson-twenty-nine-student incorporating-one-page-student template-print-safe" id="selected-material">
      <div className="material-title-row">
        <div>
          <span>STUDENT PAGE · TOEFL ACADEMIC DISCUSSION</span>
          <h2>Lesson 29 (Template 1)</h2>
          <p className="material-version">Animals in Zoos</p>
        </div>
        <div className="material-actions">
          <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
          <button onClick={copyStudentPage} aria-label="Copy the student page text">{pageCopied ? "✓ Page copied!" : "⧉ Copy student page"}</button>
          <button onClick={() => printDiscussionWriting("student")}>Print student page</button>
        </div>
      </div>
      <p className="instructions">Read the professor’s question and the two classmates’ responses. Then use the basic structure to plan a response that contributes to the academic discussion. In the test, you will have 10 minutes. An effective response will contain at least 100 words.</p>
      <section className="discussion-professor">
        <span>PROFESSOR</span>
        <p>Animal rights are grounded in legal and moral principles, and they have inspired an ongoing debate in biology. One issue that continually arises is whether animals should be kept in zoos. Some people argue that zoos protect animals, while others insist that animals should live in their natural habitats. <strong>What do you think about zoos? Are they beneficial or harmful to animals? Why?</strong></p>
      </section>
      <div className="discussion-viewpoints discussion-viewpoints-no-clues">
        <article>
          <span>KIM</span>
          <p>I think zoos are beneficial to animals. For one thing, zoos offer veterinary care for sick animals that have been injured or abandoned in the wild. Zoos also provide a safe environment for endangered species to breed and have saved many species from extinction. Modern zoos emphasize conservation and education, and they offer many opportunities to learn about the animals there.</p>
        </article>
        <article>
          <span>DAVID</span>
          <p>I strongly disagree with Kim’s claim that zoos prioritize conservation and education. In my opinion, they are operated mainly to entertain people at the expense of animals. Animals confined in zoos do not have the space that they would have in their natural habitats. Their small exhibition areas are designed to help visitors see them, not to allow the animals to live and behave as they would in the wild.</p>
        </article>
      </div>
      <section className="incorporating-note-section incorporating-template lesson-one-template">
        <span>TEMPLATE 1</span><h3>Agreement + Counterargument with “However”</h3>
        <div className="incorporating-template-grid">
          <article className="discussion-complete-template">
            <p>I agree with <strong>[Name]</strong>’s opinion. He/She mentions that <strong>[main idea]</strong>. For example, <strong>[specific example and explanation]</strong>. <strong>[Other Name]</strong> argues that <strong>[opposing idea]</strong>. However, <strong>[counterargument and support]</strong>.</p>
          </article>
        </div>
      </section>
      <section className="writing-sample incorporating-lesson-sample">
        <span>STUDENT SAMPLE ESSAY · TEMPLATE 1</span>
        <p>{studentModel}</p>
      </section>
      <div className="student-print-footer"><button onClick={() => printDiscussionWriting("student")}>Print student page</button></div>
    </section>
    <section className="full-material writing-material discussion-samples-page">
      <div className="material-title-row">
        <div>
          <span>SAMPLE ESSAYS · TOEFL WRITING</span>
          <h2>Lesson 29 – Animals in Zoos</h2>
        </div>
        <button onClick={() => printDiscussionWriting("samples")}>Print sample essays</button>
      </div>
      <p className="instructions">Compare two complete responses. Notice how each writer supports one classmate’s position and answers the opposing viewpoint.</p>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 1 · ZOOS ARE HARMFUL</span>
        <p>{studentModel}</p>
      </section>
      <section className="writing-sample">
        <span>SAMPLE ESSAY 2 · ZOOS ARE BENEFICIAL</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environments where endangered species can breed and sick animals can receive care. For example, polar bears are losing their natural habitats because Arctic ice is melting as a result of global warming. Well-managed zoos can protect some of these animals, provide veterinary treatment, and support breeding programs. David raises a valid concern that zoos may not give animals enough space. However, many modern zoos are creating larger, more natural environments, such as safari parks and spacious aquatic habitats, to reduce animals’ stress and improve their quality of life.</p>
      </section>
    </section>
    <section className="full-material writing-material discussion-teacher-page">
      <div className="material-title-row">
        <div>
          <span>TEACHER’S PAGE · TOEFL WRITING</span>
          <h2>Lesson 29 – Animals in Zoos</h2>
          <p className="material-version">Other Clues for Each Side</p>
        </div>
        <button onClick={() => printDiscussionWriting("teacher")}>Print teacher’s page</button>
      </div>
      <div className="discussion-viewpoints teacher-opinion-clues incorporating-lesson-clues">
        <article>
          <span>KIM · ZOOS ARE BENEFICIAL</span>
          <h3>Kim’s Side</h3>
          <ul>
            <li>provide veterinary care for sick or injured animals</li>
            <li>protect rescued animals that cannot survive in the wild</li>
            <li>support carefully managed breeding programs</li>
            <li>study animal health and reproduction to support conservation</li>
            <li>encourage visitors to care about endangered species</li>
            <li>raise funds for habitat protection and conservation projects</li>
          </ul>
        </article>
        <article>
          <span>DAVID · ZOOS ARE HARMFUL</span>
          <h3>David’s Side</h3>
          <ul>
            <li>limit animals’ space to roam, hunt, and migrate</li>
            <li>separate animals from their natural habitats and social groups</li>
            <li>cause stress through confinement and constant visitor attention</li>
            <li>make it difficult for captive animals to develop survival skills</li>
            <li>prioritize ticket sales and entertainment over animal welfare</li>
            <li>teach less about natural behavior than observation in the wild</li>
          </ul>
        </article>
      </div>
      <section className="teacher-useful-expressions">
        <span>USEFUL EXPRESSIONS</span>
        <h3>Language for Building the Response</h3>
        <div className="teacher-expression-grid">
          <article>
            <h4>Agreeing &amp; Supporting</h4>
            <ul>
              <li>I agree with ___’s opinion that …</li>
              <li>___ makes a convincing point about …</li>
              <li>Another important point is that …</li>
              <li>This is especially important because …</li>
            </ul>
          </article>
          <article>
            <h4>Examples &amp; Results</h4>
            <ul>
              <li>A good example of this is …</li>
              <li>For instance, well-managed zoos can …</li>
              <li>This can lead to …</li>
              <li>As a result, animals may …</li>
            </ul>
          </article>
          <article>
            <h4>Counterarguments</h4>
            <ul>
              <li>___ raises a valid point that …</li>
              <li>Although ___ argues that …, I believe …</li>
              <li>However, this concern can be addressed by …</li>
              <li>Nevertheless, this does not necessarily mean that …</li>
            </ul>
          </article>
          <article>
            <h4>Topic-Specific Language</h4>
            <ul>
              <li>provide veterinary care / protect endangered species</li>
              <li>support breeding and conservation programs</li>
              <li>recreate more natural habitats / improve animals’ quality of life</li>
              <li>show signs of stress / prioritize entertainment over animal welfare</li>
            </ul>
          </article>
        </div>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 1 · GOOGLE DOC TAB 7</span>
        <p>I agree with David’s opinion. He mentions that zoo do not have the space enough to animal. In my case, I went to the zoo with my family last week. I saw three killer whales that live in a small space. They often show stressful behavior such as striking their head toward the wall. Some experts say that Killer whales living in a zoo, whose life expectancy is shorter than those living in the wilds.</p>
        <p>Kim mentions that zoos provide many chances to learn about the animals. However, zoos are not a good place to educate. We can see them real animals but we cannot see their wilderness because they can’t run, or hunt in the zoos. If you want to learn about an animal, documentaries are better sources. There are many points of animal’s diet or hunting.</p>
      </section>
      <section className="writing-sample original-tab7-sample">
        <span>ORIGINAL SAMPLE ESSAY 2 · GOOGLE DOC TAB 7</span>
        <p>I agree with Kim’s opinion. He mentions that zoos provide safe environment for endangered species to breed and care for sick animals. For example, Now polar bears do not have a place to live in. Polar bear’s habitat are melting because of global warming. So zoos are helping a polar bear to breed well and they also care many other endangered animals.</p>
        <p>David mentions that zoos does not have the space to enough to animals. However, recently, zoos are making large spaces for animals to reduce their stresses such as safaris and aquariums. There are also similar with their habitats.</p>
      </section>
    </section>
    </>
  );
}

function EmailWritingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Volunteer Club Invitation</h2></div>
          <div className="material-actions">
            <button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button>
            <button onClick={() => printEmailWriting("student")}>Print student page</button>
          </div>
        </div>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You will have <strong>seven minutes</strong> to read the instructions and write the email.</p>
          <p>You are a member of the university Volunteer Club. The club is looking for new members this semester, and you want to invite your classmates to join.</p>
          <p><strong>Write an email to your classmate, Gabriel.</strong> In your email, do the following:</p>
          <ul><li>Explain the purpose of the Volunteer Club.</li><li>Describe the main activities of the club.</li><li>Provide the date, time, and location of the first meeting.</li></ul>
        </section>
        <section className="email-form-section">
          <div className="section-kicker">STUDENT WRITING FORM</div><h3>Build Your Email in Five Parts</h3>
          <div className="email-form-grid">
            <article><b>1. Greeting</b><p>Hi Gabriel,</p></article>
            <article><b>2. Friendly Opening</b><p>How’s your week going?</p><div className="email-writing-line" /></article>
            <article><b>3. Purpose</b><p>I’m writing because our university’s Volunteer Club is __________.</p><div className="email-writing-line" /></article>
            <article><b>4. Details</b><p>We usually __________. Our first meeting is __________ at __________ in __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
            <article><b>5. Friendly Closing</b><p>It would be great if you could join us!</p><p>Best,<br />__________</p></article>
          </div>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>SAMPLE 1</span><div className="email-paper">
            <p>Hi Gabriel,</p>
            <p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p>
            <p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p>
            <p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p>
            <p>Best,<br />Lee</p>
          </div></article>
        </section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row">
          <div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 1 – Clues &amp; Sample Emails</h2></div>
          <button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button>
        </div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Purpose</h3><ul><li>give back to the local community</li><li>help people who need support</li><li>make the neighborhood a better place</li><li>bring students together through service</li></ul></section>
          <section><h3>Clues: Activities</h3><ul><li>tutor younger students</li><li>organize food or clothing drives</li><li>help at local schools</li><li>clean parks or public spaces</li><li>visit elderly people</li></ul></section>
          <section><h3>Clues: Meeting Details</h3><ul><li>Friday, May 1st</li><li>5:00 p.m.</li><li>Student Hall, Room 202</li><li>invite Gabriel in a friendly way</li></ul></section>
          <section><h3>Useful Expressions</h3><ul><li>I’m writing because …</li><li>The club is all about …</li><li>We do things like …</li><li>Our first meeting will be held …</li><li>You should definitely swing by if you’re free.</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students must cover all three task points.</li><li>Use a friendly tone because the recipient is a classmate.</li><li>Keep the opening and closing short so there is enough time for the required details.</li><li>Encourage clear paragraphs: purpose, activities, then meeting information.</li></ul></section>
        <section className="email-samples">
          <article><span>SAMPLE 1 · BASIC FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because our university’s Volunteer Club is looking for new members. Basically, the club is all about giving back to the community and helping people nearby.</p><p>We do a lot of different things, like spending time with children at local schools or helping out at the city park. It’s a lot of fun and a great way to meet people outside of class.</p><p>Our first meeting is this Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. It would be great if you could make it!</p><p>Best,<br />Lee</p></div></article>
          <article><span>SAMPLE 2 · NATURAL FLOW</span><div className="email-paper"><p>Hi Gabriel,</p><p>How’s your week going? I’m writing because I’m part of the Volunteer Club on campus, and we’re trying to recruit some new faces this term. The whole point of the club is to tackle local issues and make the neighborhood a bit better.</p><p>We’re usually pretty busy with activities like organizing food drives or tutoring younger students. It’s honestly rewarding, and it looks good on a résumé, too!</p><p>Anyway, we’re having a kickoff meeting on Friday, May 1st, at 5:00 p.m. in Student Hall, Room 202. You should definitely swing by if you’re free.</p><p>Catch you later,<br />Lee</p></div></article>
        </section>
      </section>
    </>
  );
}

function EmailWritingLesson2Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const formalLanguage = [
    ["fix", "repair / resolve"], ["bad", "unsatisfactory / unacceptable"],
    ["help me", "assist me"], ["tell me", "inform me"],
    ["problem", "issue"], ["a lot of", "numerous / several"],
    ["I want", "I would like"], ["get better", "improve"],
  ];
  const mistakes = [
    ["I very disappointed.", "I am very disappointed.", "The adjective “disappointed” needs the verb “be” before it."],
    ["Please repair it fastly.", "Please repair it quickly.", "“Fastly” is not a natural English adverb. Use “quickly” in formal writing."],
    ["I wait your response.", "I look forward to your response.", "“Wait your response” is not natural in a formal email. The correction is polite and professional."],
    ["The gym have many problems.", "The gym has many problems.", "The singular subject “the gym” needs the singular verb “has.”"],
    ["Machines was broken.", "The machines were broken.", "“Machines” is plural, so it needs “were.” Use “the” for the specific gym machines."],
    ["I want that you fix it.", "I would like you to repair it.", "“I want that you…” sounds unnatural and too direct. “I would like you to…” is more polite."],
    ["Staff were not helping me good.", "The staff did not help me properly.", "After “help,” use an adverb such as “properly,” not the adjective “good.”"],
    ["I didn’t used the gym often.", "I didn’t use the gym often.", "After “didn’t,” the main verb must be in the base form."],
    ["The conditions affect me badlyly.", "The conditions affected me badly.", "“Badlyly” is not a word. The past tense “affected” fits a completed experience."],
    ["Please answer me fast.", "Please respond as soon as possible.", "The correction is more professional and suitable for a formal email."],
  ];
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page email-complaint-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 2 – Fitness Center Complaint</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-lesson-intro">
          <div><span>WRITE AN EMAIL #1</span><h3>7 minutes · about 120–150 words</h3><p>Write a clear, organized email using polite and formal language. Explain problems logically, support your ideas with specific details, and make a professional request.</p></div>
          <ul><li>Formal complaint / request</li><li>Explain the problem and its effect</li><li>Request a practical solution</li><li>Use linking words correctly</li></ul>
        </section>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You recently joined a fitness center in your city because its website advertised excellent facilities and professional service. However, after using the gym for several days, you noticed some major problems. You decide to contact the gym manager, Ms. Parker, to explain the situation and request improvements.</p>
          <p><strong>Write an email to Ms. Parker.</strong> In your email, do the following:</p>
          <ul><li>Describe the problems you experienced.</li><li>Explain how the situation affected you.</li><li>Request that the problems be resolved soon.</li></ul>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>MODEL ANSWER</span><div className="email-paper"><p>Dear Ms. Parker,</p><p>I recently joined your fitness center because the website advertised modern facilities and excellent customer service. However, after using the gym for several days, I noticed several problems that disappointed me.</p><p>Firstly, some exercise machines were not functioning properly. In addition, the changing rooms were sometimes untidy, and it was difficult to find staff members when assistance was needed. As a result, my overall experience at the gym has been quite frustrating.</p><p>I would appreciate it if these issues could be resolved as soon as possible. I believe that improving the facilities and customer service would greatly benefit all members.</p><p>Thank you for your attention. I look forward to your response.</p><p>Sincerely,<br />Alex Carter</p></div></article>
        </section>
        <section className="email-guide-grid">
          <article><div className="section-kicker">SUGGESTED STRUCTURE</div><ol><li>Greeting</li><li>Reason for writing</li><li>Describe the problems</li><li>Explain the effect</li><li>Request action</li><li>Closing sentence</li></ol></article>
          <article><div className="section-kicker">USEFUL LINKING WORDS</div><ul><li>Firstly,</li><li>In addition,</li><li>Furthermore,</li><li>As a result,</li><li>Therefore,</li><li>For this reason,</li><li>I would appreciate it if…</li><li>I look forward to your response.</li></ul></article>
        </section>
        <section className="formal-language-section">
          <div className="section-kicker">FORMAL VS. INFORMAL LANGUAGE</div><h3>Choose professional language for a complaint email</h3>
          <div className="formal-language-table"><div className="table-head">Informal</div><div className="table-head">Formal</div>{formalLanguage.map(([informal, formal]) => <div className="formal-row" key={informal}><span>{informal}</span><strong>{formal}</strong></div>)}</div>
        </section>
      </section>
      <section className="full-material writing-material email-writing-material email-teacher-page email-complaint-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S RESOURCES · TOEFL EMAIL WRITING</span><h2>Lesson 2 – Common Mistakes &amp; Timing</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid complaint-clue-grid">
          <section><h3>Clues: Different Problems</h3><ul><li>The showers do not have hot water.</li><li>Several lockers are broken or cannot be locked.</li><li>The gym is overcrowded during peak hours.</li><li>The air-conditioning or ventilation is poor.</li><li>Fitness classes are often canceled without notice.</li><li>Membership fees are charged incorrectly.</li><li>The swimming pool is frequently closed.</li><li>The music is too loud to exercise comfortably.</li></ul></section>
          <section><h3>Clues: Possible Effects</h3><ul><li>could not complete a planned workout</li><li>had to wait a long time to use equipment</li><li>felt uncomfortable or unsafe</li><li>could not store personal belongings securely</li><li>wasted time traveling to a canceled class</li><li>paid for services that were unavailable</li></ul></section>
          <section><h3>Clues: Possible Requests</h3><ul><li>repair the showers and lockers promptly</li><li>limit entry during the busiest hours</li><li>improve ventilation and temperature control</li><li>notify members before canceling classes</li><li>correct the charge and issue a refund</li><li>provide a clear maintenance schedule</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>10 Typical Student Mistakes</h3><div className="mistake-grid">{mistakes.map(([incorrect, correct, explanation], index) => <article key={incorrect}><h4>{index + 1}. Incorrect: <span>{incorrect}</span></h4><p><b>Correct:</b> {correct}</p><p><b>Explanation:</b> {explanation}</p></article>)}</div></section>
        <div className="email-support-grid timing-support-grid"><section><h3>Recommended Time Management</h3><ul><li>30 seconds — Analyze the instructions</li><li>1 minute — Make a plan</li><li>5 minutes — Write the email</li><li>30 seconds — Check grammar and punctuation</li></ul></section><section><h3>Recommended Word Distribution</h3><ul><li>Introduction → 20–30 words</li><li>Describe the problems → 40–50 words</li><li>Explain the effects → 30–40 words</li><li>Request action + closing → 20–30 words</li></ul></section></div>
      </section>
    </>
  );
}

function EmailWritingLesson4Material() {
  const [copied, setCopied] = useState(false);
  const semiFormalLanguage = [
    ["My neighbors are driving me crazy.", "My neighbors have been causing a serious noise problem."],
    ["They party all the time.", "They frequently host loud gatherings late at night."],
    ["I can’t sleep at all.", "The noise makes it very difficult for me to sleep."],
    ["I told them to stop.", "I have already asked them politely to keep the noise down."],
    ["They didn’t care.", "Unfortunately, they ignored my request."],
    ["You need to do something.", "Could you please take appropriate action?"],
    ["Tell them to be quiet.", "Would it be possible for you to contact them about this issue?"],
    ["What do I do next?", "Could you let me know what procedure I should follow if the problem continues?"],
  ];
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-4#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page email-complaint-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 4 – Noisy Neighbors</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-lesson-intro">
          <div><span>WRITE AN EMAIL</span><h3>7 minutes · about 120–150 words</h3><p>Write a clear, formal complaint email. Explain the continuing problem, describe what you have already done, and ask the property manager to take action.</p></div>
          <ul><li>Formal complaint / request</li><li>Give specific details about the noise</li><li>Explain its effect on daily life</li><li>Ask about action and official procedures</li></ul>
        </section>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You rent an apartment at Lakeside Residences. For the past three weeks, your upstairs neighbors have been hosting loud gatherings late at night, often continuing past midnight. Music, loud conversations, and footsteps make it very difficult for you to sleep, especially on weekdays when you must wake up early for work.</p>
          <p><strong>Write an email to Ms. Delgado, the property manager.</strong> In your email, do the following:</p>
          <ul><li>Clearly explain how long the problem has continued, what kind of noise you hear, and how it affects your daily life.</li><li>Describe what you have already done to try to solve the problem yourself.</li><li>Ask what action management can take and what official procedure you should follow if the problem continues.</li></ul>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>MODEL ANSWER</span><div className="email-paper"><p>Dear Ms. Delgado,</p><p>My name is Scott Tenormin, and I rent apartment 506 at Lakeside Residences. I’m writing because my upstairs neighbors have been extremely noisy over the past three weeks. Almost every night, they host loud parties that prevent me from sleeping. This has a profound effect on my quality of life because my shifts at work begin early in the morning.</p><p>I have already tried talking to them about the problem, but they have ignored my requests to keep quiet at night. Would it be possible for you to handle this issue by contacting my neighbors? I am sure that an official warning would encourage them to change their habits. Meanwhile, could you please let me know what procedures I should follow if this occurs again?</p><p>Thank you very much,<br />Scott Tenormin</p></div></article>
        </section>
        <section className="email-guide-grid">
          <article><div className="section-kicker">SUGGESTED STRUCTURE</div><ol><li>Formal greeting</li><li>Introduce yourself and your apartment</li><li>Explain the noise and duration</li><li>Describe its effect</li><li>Explain your previous action</li><li>Request management action and procedures</li></ol></article>
          <article><div className="section-kicker">USEFUL EXPRESSIONS</div><ul><li>I’m writing because…</li><li>For the past three weeks…</li><li>This has had a serious effect on…</li><li>I have already tried…</li><li>Would it be possible for you to…?</li><li>Could you please let me know…?</li><li>If the problem continues…</li><li>Thank you for your assistance.</li></ul></article>
        </section>
        <section className="formal-language-section">
          <div className="section-kicker">TOO INFORMAL VS. BETTER SEMI-FORMAL LANGUAGE</div><h3>Use calm, polite language when writing to a property manager</h3>
          <div className="formal-language-table"><div className="table-head">Too Informal</div><div className="table-head">Better Semi-Formal</div>{semiFormalLanguage.map(([informal, semiFormal]) => <div className="formal-row" key={informal}><span>{informal}</span><strong>{semiFormal}</strong></div>)}</div>
        </section>
      </section>
      <section className="full-material writing-material email-writing-material email-teacher-page email-complaint-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S RESOURCES · TOEFL EMAIL WRITING</span><h2>Lesson 4 – Noisy Neighbors</h2><p className="material-version">Idea Clues, Language Support &amp; Teaching Focus</p></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid complaint-clue-grid">
          <section><h3>Clues: Noise Details</h3><ul><li>loud music with a heavy bass</li><li>shouting and loud conversations</li><li>constant footsteps and moving furniture</li><li>gatherings continuing after midnight</li><li>noise occurring mainly on weekdays</li></ul></section>
          <section><h3>Clues: Effects</h3><ul><li>cannot fall asleep or wakes repeatedly</li><li>feels exhausted at work the next day</li><li>has difficulty concentrating</li><li>must wake up early for a morning shift</li><li>quality of life has seriously declined</li></ul></section>
          <section><h3>Clues: Previous Actions &amp; Requests</h3><ul><li>spoke politely to the neighbors</li><li>left a written note asking them to be quiet</li><li>recorded the dates and times of the noise</li><li>request an official warning</li><li>ask about filing a formal complaint</li><li>ask whether evidence or a noise log is required</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should cover all three task points, including what they already did.</li><li>The tone should remain calm, factual, and respectful.</li><li>Specific details make the complaint more convincing: duration, time, noise type, and effect.</li><li>Encourage polite request forms such as “Would it be possible…?” and “Could you please…?”</li><li>Check that the sender’s name is consistent throughout the email.</li></ul></section>
      </section>
    </>
  );
}

function FormalEmailWritingLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=formal-email-writing-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const formalLanguage = [
    ["tell me", "inform me"], ["help me", "assist me"],
    ["I want", "I would like"], ["find out", "obtain information"],
    ["rules", "requirements"], ["date", "deadline"],
    ["papers", "documents"], ["send me", "provide me with"],
  ];
  const mistakes = [
    ["I want information about scholarship.", "I would like information about the scholarship.", "In formal emails, “I would like” sounds more polite and professional than “I want.” The noun “scholarship” also needs the article “the.”"],
    ["Can you send me informations?", "Could you provide me with information?", "“Information” is an uncountable noun in English, so we do not use “informations.”"],
    ["I need know the deadlines.", "I need to know the deadlines.", "After “need,” use the infinitive structure “to know.”"],
    ["The website not explain requirements.", "The website does not explain the requirements.", "In present simple negative sentences, use “does not” before the main verb."],
    ["I am writing for ask information.", "I am writing to ask for information.", "After “writing,” use the infinitive “to ask,” and the phrase is “ask for information.”"],
    ["Please answer me soonly.", "Please respond as soon as possible.", "“Soonly” does not exist in English. The corrected sentence is more formal and natural."],
    ["Scholarship requirements is confusing.", "The scholarship requirements are confusing.", "“Requirements” is plural, so the verb must also be plural: “are.”"],
    ["I look forward hear from you.", "I look forward to hearing from you.", "After “look forward to,” use a noun or gerund (-ing form)."],
    ["I will very appreciate your help.", "I would greatly appreciate your help.", "The adverb “greatly” is more natural and formal in professional emails."],
    ["Please give me answer quickly.", "Please provide a response at your earliest convenience.", "The corrected sentence is more polite, formal, and appropriate for academic request emails."],
  ];

  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page email-complaint-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Formal Email Writing – Lesson 1</h2><p className="material-version">Scholarship Information Request</p></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-lesson-intro">
          <div><span>WRITE AN EMAIL #2</span><h3>7 minutes · about 120–150 words</h3><p>Write a clear, organized request email using polite and professional language. Explain your request logically, provide relevant supporting details, and ask for important information.</p></div>
          <ul><li>Formal request email</li><li>Explain why you are writing</li><li>Ask for scholarship requirements</li><li>Request deadlines and application details</li></ul>
        </section>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>You are planning to apply for a university scholarship next year. However, the university website does not provide enough information about the application process and required documents. You decide to contact the admissions officer, Mr. Reynolds, to request additional information.</p>
          <p><strong>Write an email to Mr. Reynolds.</strong> In your email, do the following:</p>
          <ul><li>Explain why you are writing.</li><li>Ask for information about the scholarship requirements.</li><li>Request details about important application deadlines.</li></ul>
        </section>
        <section className="email-samples student-email-sample">
          <article><span>MODEL ANSWER</span><div className="email-paper"><p>Dear Mr. Reynolds,</p><p>I am writing to request additional information regarding the university scholarship program. I am planning to apply next year, but I could not find enough details on the university website.</p><p>Firstly, I would like to know more about the scholarship requirements and the documents that applicants must submit. In addition, could you please inform me whether international students are eligible for this scholarship?</p><p>Furthermore, I would appreciate it if you could provide information about the important application deadlines and the selection process. This information would greatly help me prepare my application correctly.</p><p>Thank you for your time and assistance. I look forward to your response.</p><p>Sincerely,<br />Emma Wilson</p></div></article>
        </section>
        <section className="email-guide-grid">
          <article><div className="section-kicker">SUGGESTED EMAIL STRUCTURE</div><ol><li>Greeting</li><li>Reason for writing</li><li>Ask for information</li><li>Request important details</li><li>Polite closing request</li><li>Closing sentence</li></ol></article>
          <article><div className="section-kicker">USEFUL LINKING WORDS AND PHRASES</div><ul><li>Firstly,</li><li>In addition,</li><li>Furthermore,</li><li>As a result,</li><li>Therefore,</li><li>For this reason,</li><li>I would appreciate it if…</li><li>I look forward to your response.</li></ul></article>
        </section>
        <section className="formal-language-section">
          <div className="section-kicker">FORMAL VS. INFORMAL LANGUAGE</div><h3>Choose professional language for an academic request</h3>
          <div className="formal-language-table"><div className="table-head">Informal</div><div className="table-head">Formal</div>{formalLanguage.map(([informal, formal]) => <div className="formal-row" key={informal}><span>{informal}</span><strong>{formal}</strong></div>)}</div>
        </section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page email-complaint-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S RESOURCES · TOEFL EMAIL WRITING</span><h2>Formal Email Writing – Lesson 1</h2><p className="material-version">Scholarship Request · Clues, Common Mistakes &amp; Timing</p></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid complaint-clue-grid">
          <section><h3>Clues: Scholarship Requirements</h3><ul><li>minimum grade-point average</li><li>required field of study or year level</li><li>financial-need requirements</li><li>eligibility for international students</li><li>language-test score requirements</li></ul></section>
          <section><h3>Clues: Required Documents</h3><ul><li>academic transcripts</li><li>letters of recommendation</li><li>a personal statement or study plan</li><li>proof of income or financial need</li><li>language-test results</li></ul></section>
          <section><h3>Clues: Important Details</h3><ul><li>application opening and closing dates</li><li>online or paper submission process</li><li>interview or additional screening</li><li>date when successful applicants are notified</li><li>contact person for further questions</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>10 Typical Student Mistakes</h3><div className="mistake-grid">{mistakes.map(([incorrect, correct, explanation], index) => <article key={incorrect}><h4>{index + 1}. Incorrect: <span>{incorrect}</span></h4><p><b>Correct:</b> {correct}</p><p><b>Explanation:</b> {explanation}</p></article>)}</div></section>
        <div className="email-support-grid timing-support-grid"><section><h3>Recommended Time Management</h3><ul><li>30 seconds — Analyze the instructions</li><li>1 minute — Make a plan</li><li>5 minutes — Write the email</li><li>30 seconds — Check grammar and punctuation</li></ul></section><section><h3>Recommended Word Distribution</h3><ul><li>Introduction → 20–30 words</li><li>Ask for information → 40–50 words</li><li>Request important details → 30–40 words</li><li>Polite closing → 20–30 words</li></ul></section></div>
      </section>
    </>
  );
}

function EmailWritingLesson3Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=email-writing-lesson-3#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const semiFormalLanguage = [
    ["awesome school", "excellent language school"],
    ["teachers are super nice", "the teachers are very supportive"],
    ["you’ll learn really fast", "you will make rapid progress"],
    ["cool activities", "interesting extracurricular activities"],
    ["great place", "excellent environment"],
  ];
  const modelAnswer = <div className="email-paper"><p>Hi Emily,</p><p>I hope you are doing well. Since you asked me about studying English abroad, I thought I should recommend Greenhill Language Institute, where I completed a course last year.</p><p>Firstly, the teachers are highly supportive and always encourage students to participate actively in class discussions. In addition, the lessons are organized in such a way that students constantly practice speaking and writing in realistic situations. As a result, even shy students become noticeably more confident after several weeks.</p><p>What impressed me the most was the friendly international environment. Not only did I improve my English significantly, but I also made friends from several different countries.</p><p>If I were you, I would start preparing in advance by reviewing grammar and practicing spoken English regularly. I am confident that Greenhill would be an excellent choice for you.</p><p>Best wishes,<br />Alex</p></div>;

  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page email-complaint-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Lesson 3 – Language School Recommendation</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-lesson-intro">
          <div><span>WRITE AN EMAIL #6</span><h3>7 minutes · about 120–150 words</h3><p>Write a clear semi-formal recommendation email. Give logical supporting reasons, use persuasive but natural vocabulary, and provide useful advice.</p></div>
          <ul><li>Semi-formal recommendation email</li><li>Recommend the language school</li><li>Describe its advantages</li><li>Give practical preparation advice</li></ul>
        </section>
        <section className="email-task-box">
          <span>TOEFL EMAIL TASK</span>
          <p>Your younger cousin is planning to study English abroad next year and has asked you for advice about choosing a language school. You recently completed a course at Greenhill Language Institute and had a very positive experience there. You decide to send your cousin an email recommending this school.</p>
          <p><strong>Write an email to your cousin, Emily Carter.</strong> In your email, do the following:</p>
          <ul><li>Explain why you are recommending the school.</li><li>Describe the advantages of studying there.</li><li>Give advice about preparing for the course.</li></ul>
        </section>
        <section className="email-samples student-email-sample"><article><span>HIGH-SCORING MODEL ANSWER</span>{modelAnswer}</article></section>
        <section className="email-guide-grid">
          <article><div className="section-kicker">SUGGESTED EMAIL STRUCTURE</div><ol><li>Greeting</li><li>Reason for writing</li><li>Recommend the school</li><li>Describe advantages</li><li>Give useful advice</li><li>Friendly closing sentence</li></ol></article>
          <article><div className="section-kicker">USEFUL LINKING WORDS AND PHRASES</div><ul><li>Firstly,</li><li>In addition,</li><li>Furthermore,</li><li>As a result,</li><li>Therefore,</li><li>For this reason,</li><li>I highly recommend…</li><li>I am confident that…</li></ul></article>
        </section>
        <section className="formal-language-section">
          <div className="section-kicker">SEMI-FORMAL VS. TOO INFORMAL LANGUAGE</div><h3>Use friendly but polished recommendation language</h3>
          <div className="formal-language-table"><div className="table-head">Too Informal</div><div className="table-head">Better Semi-Formal</div>{semiFormalLanguage.map(([informal, formal]) => <div className="formal-row" key={informal}><span>{informal}</span><strong>{formal}</strong></div>)}</div>
        </section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page email-complaint-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S RESOURCES · TOEFL EMAIL WRITING</span><h2>Lesson 3 – Language School Recommendation</h2><p className="material-version">Clues, Advanced Grammar &amp; Teaching Focus</p></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid complaint-clue-grid">
          <section><h3>Clues: Why Recommend It</h3><ul><li>had a very positive personal experience</li><li>made rapid progress in speaking and writing</li><li>received useful individual feedback</li><li>felt welcomed by teachers and classmates</li><li>offers good value for the course fee</li></ul></section>
          <section><h3>Clues: Advantages</h3><ul><li>highly supportive and experienced teachers</li><li>small classes with active participation</li><li>realistic speaking and writing practice</li><li>a friendly international environment</li><li>interesting extracurricular activities</li></ul></section>
          <section><h3>Clues: Preparation Advice</h3><ul><li>review basic grammar before the course</li><li>practice spoken English regularly</li><li>learn useful everyday vocabulary</li><li>prepare questions to ask the teachers</li><li>be willing to speak even when unsure</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Advanced Grammar Features Used in the Model Answer</h3><ul><li><b>Second conditional:</b> If I were you, I would…</li><li><b>Inversion:</b> Not only did I improve…, but I also…</li><li><b>Relative clause:</b> Greenhill Language Institute, where I completed…</li><li><b>Complex sentence:</b> lessons are organized in such a way that…</li><li><b>Advanced cohesive devices:</b> In addition, As a result, What impressed me most…</li><li><b>Semi-formal recommendation language:</b> I highly recommend…, I am confident that…</li></ul></section>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should cover all three required task points.</li><li>The tone should be warm because the recipient is a cousin, but not overly casual.</li><li>Each advantage should include a specific explanation or result.</li><li>Encourage one or two advanced grammar structures used accurately rather than many structures used unnaturally.</li></ul></section>
        <section className="email-samples student-email-sample"><article><span>HIGH-SCORING MODEL ANSWER</span>{modelAnswer}</article></section>
      </section>
    </>
  );
}

function RecommendationLesson1Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-1#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const sampleOne = <div className="email-paper"><p>Hi Zack,</p><p>It’s so exciting to hear that you’re visiting my city next month! Let me recommend some local places to help you enjoy your trip.</p><p>First, you don’t want to miss Gyeongbokgung Palace in the center of Seoul. You should also check out the trendy streets and fashion stores in Hongdae. You can watch street performances and live shows there, too.</p><p>For food, I recommend trying Korean barbecue. I’ll text you the location of a restaurant that my family often visits. You’re going to love the grilled pork belly and side dishes.</p><p>Finally, one useful tip is to carry a little cash. Cards are widely accepted, but some street markets and smaller shops still prefer cash. I hope this helps you plan your trip!</p><p>Best,<br />Lee</p></div>;
  const sampleTwo = <div className="email-paper"><p>Hi Zack,</p><p>I’m so excited to hear that you’re finally visiting New Zealand! If you enjoy the outdoors, you must visit Aoraki / Mount Cook. It is the country’s highest mountain, and the view of the snow-capped peaks reflected in the glacier lakes is absolutely breathtaking. Even if you aren’t an experienced climber, the walking tracks around the base are very accessible.</p><p>For food, you should visit a local bakery and try a mince-and-cheese pie, which is a classic Kiwi favorite. For dessert, don’t miss hokey pokey ice cream—vanilla ice cream mixed with crunchy honeycomb pieces.</p><p>Finally, the weather can be unpredictable, so pack several layers and always carry a waterproof jacket. The sun is also very strong, even on cloudy days, so remember to use sunscreen.</p><p>I hope you have an amazing trip!</p><p>Best,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row">
          <div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1</h2></div>
          <div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div>
        </div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · TRIP 1</span><p>Your close friend Zack is planning to visit your city for the first time next month. He has asked you for recommendations to make his trip enjoyable.</p><p><strong>Write an email to Zack.</strong> In your email, do the following:</p><ul><li>Recommend places he should visit.</li><li>Suggest local food he should try.</li><li>Give advice for traveling in your country.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Recommendation Email</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Zack,<br />I’m so excited that you’re visiting __________!</p></article>
          <article><b>2. Places</b><p>You should visit __________ because __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Local Food</b><p>I recommend trying __________. It is __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Travel Advice</b><p>One useful tip is to __________. Also, remember to __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have an amazing trip!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>

      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 1 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Places</h3><ul><li>a traditional palace or temple</li><li>a famous mountain or national park</li><li>a shopping or entertainment district</li><li>a museum, market, beach, or scenic viewpoint</li></ul></section>
          <section><h3>Clues: Local Food</h3><ul><li>a popular barbecue restaurant</li><li>street food at a traditional market</li><li>a local bakery or regional specialty</li><li>a traditional dessert or ice cream flavor</li></ul></section>
          <section><h3>Clues: Travel Advice</h3><ul><li>carry some cash</li><li>use public transportation</li><li>pack for changing weather</li><li>bring sunscreen or a waterproof jacket</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>You don’t want to miss …</li><li>You should definitely check out …</li><li>I highly recommend trying …</li><li>One useful tip is to …</li><li>Remember to …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly cover places, food, and travel advice.</li><li>Each recommendation should include a short reason or useful detail.</li><li>Use a warm, friendly tone because Zack is a close friend.</li><li>Organize the email into short paragraphs so it is easy to follow.</li></ul></section>
        <section className="email-samples"><article><span>SAMPLE 1 · KOREA</span>{sampleOne}</article><article><span>SAMPLE 2 · NEW ZEALAND</span>{sampleTwo}</article></section>
      </section>
    </>
  );
}

function RecommendationLesson2Material() {
  const [copied, setCopied] = useState(false);
  const copyClassroomLink = async () => {
    const link = `${window.location.origin}${window.location.pathname}?material=recommendation-lesson-2#selected-material`;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const levelTwo = <div className="email-paper"><p>Hi Daniel,</p><p>I was so happy to hear that you’re planning a special dinner for your family this weekend. If you’re looking for a unique place in the neighborhood, I highly recommend a restaurant called The Green Garden.</p><p>I think it’s a perfect choice for a celebration because of its incredible atmosphere. The restaurant uses soft, colorful lighting that changes with each course, and it plays relaxing ambient sounds that make you feel as if you’re dining in nature. It creates a calm and sophisticated environment that your family will definitely enjoy.</p><p>When you go, you should try their sweet-and-sour pork. It has a perfectly crispy texture on the outside and a balanced sauce that isn’t too heavy. I also suggest ordering the steamed vegetable dumplings, which are a great starter for a big group.</p><p>I’m sure you’ll have a memorable evening there. Have a wonderful time with your family!</p><p>Best regards,<br />Lee</p></div>;
  const levelThree = <div className="email-paper"><p>Dear Daniel,</p><p>I was thrilled to hear that you’re organizing a special dinner for your family this weekend! Given the importance of the occasion, I highly suggest booking a table at The Green Garden, a local gem known for its exceptional atmosphere.</p><p>What sets this restaurant apart is its unique sensory design. It uses subtle, dynamic lighting that changes with the timing of each course, complemented by soothing ambient sounds that create a tranquil natural atmosphere. This combination produces a sophisticated yet intimate setting that would be ideal for a meaningful family gathering.</p><p>Regarding the menu, I suggest prioritizing the signature sweet-and-sour pork. It is renowned for the contrast between its perfectly crisp exterior and its rich, well-balanced sauce. For a shared dish, the locally sourced vegetable platter is also an excellent accompaniment.</p><p>I’m confident that your family will find the experience truly memorable. Please let me know if you decide to go—I’d love to hear your thoughts!</p><p>Warm regards,<br />Lee</p></div>;
  return (
    <>
      <section className="full-material writing-material email-writing-material email-student-page recommendation-student-page" id="selected-material">
        <div className="material-title-row"><div><span>STUDENT PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2</h2></div><div className="material-actions"><button onClick={copyClassroomLink}>{copied ? "Link copied!" : "Copy Google Classroom link"}</button><button onClick={() => printEmailWriting("student")}>Print student page</button></div></div>
        <section className="email-task-box"><span>TOEFL EMAIL TASK · RESTAURANT</span><p>Your friend Daniel is planning a special family dinner this weekend. He has asked whether there are any good restaurants in the neighborhood.</p><p><strong>Write an email to Daniel.</strong> In your email, do the following:</p><ul><li>Recommend a restaurant for the special dinner.</li><li>Explain why it is a good choice for the occasion.</li><li>Suggest dishes that Daniel and his family should try.</li></ul></section>
        <section className="email-form-section"><div className="section-kicker">STUDENT WRITING FORM</div><h3>Plan Your Restaurant Recommendation</h3><div className="email-form-grid">
          <article><b>1. Greeting &amp; Opening</b><p>Hi Daniel,<br />I was happy to hear that __________.</p></article>
          <article><b>2. Restaurant</b><p>I highly recommend __________.</p><div className="email-writing-line" /></article>
          <article><b>3. Why It Fits</b><p>It’s a great choice because __________.</p><div className="email-writing-line" /></article>
          <article><b>4. Dishes</b><p>You should try __________. I also suggest __________.</p><div className="email-writing-line" /><div className="email-writing-line" /></article>
          <article><b>5. Closing</b><p>I hope you have a memorable evening!</p><p>Best,<br />__________</p></article>
        </div></section>
        <section className="email-samples student-email-sample"><article><span>SAMPLE 1 · LEVEL 2</span>{levelTwo}</article></section>
      </section>
      <section className="full-material writing-material email-writing-material email-teacher-page">
        <div className="material-title-row"><div><span>TEACHER’S PAGE · TOEFL EMAIL WRITING</span><h2>Recommendation – Lesson 2 · Clues &amp; Samples</h2></div><button onClick={() => printEmailWriting("teacher")}>Print teacher’s page</button></div>
        <div className="email-support-grid email-clue-grid">
          <section><h3>Clues: Restaurant</h3><ul><li>a quiet Italian restaurant</li><li>a traditional Korean restaurant</li><li>a family-style Chinese restaurant</li><li>a local restaurant with private rooms</li></ul></section>
          <section><h3>Clues: Why It Is Suitable</h3><ul><li>a calm and elegant atmosphere</li><li>friendly service and comfortable seating</li><li>enough space for a family group</li><li>a special menu for celebrations</li></ul></section>
          <section><h3>Clues: Dishes</h3><ul><li>a signature main dish</li><li>dumplings or soup as a starter</li><li>a shared vegetable or meat platter</li><li>a popular dessert</li></ul></section>
          <section><h3>Useful Recommendation Language</h3><ul><li>I highly recommend …</li><li>It would be a perfect choice because …</li><li>What sets this restaurant apart is …</li><li>You should definitely try …</li><li>I also suggest ordering …</li></ul></section>
        </div>
        <section className="teacher-email-notes"><h3>Teaching Focus</h3><ul><li>Students should clearly name a restaurant and connect it to the special occasion.</li><li>Give at least one specific reason about atmosphere, service, or seating.</li><li>Recommend two dishes and briefly describe one of them.</li><li>Keep the tone friendly and enthusiastic.</li></ul></section>
        <section className="email-samples"><article><span>LEVEL 2 SAMPLE</span>{levelTwo}</article><article><span>LEVEL 3 SAMPLE</span>{levelThree}</article></section>
      </section>
    </>
  );
}

const quiz = [
  { q: "Why does Sydelle suddenly become important to the other heirs?", a: ["She knows where Westing hid his money.", "She made a copy of the will in shorthand.", "She saw the murderer leave the mansion.", "She owns every pair’s clues.", "She was Westing’s private secretary."] },
  { q: "What does Chris begin to suspect about some clue words?", a: ["They may point to the names of heirs.", "They form Westing’s factory address.", "They describe the room where Westing died.", "They give directions to a key.", "They must be read in a mirror."] },
  { q: "What does Theo suggest the heirs should do with their clues?", a: ["Destroy them.", "Give them to Judge Ford.", "Pool them so everyone can study the full set.", "Trade them only for money.", "Send them to a newspaper."] },
  { q: "Why does Doug doubt Theo’s plan will work?", a: ["He thinks the clues are meaningless.", "He believes the heirs are too greedy to share.", "He fears the police will stop the game.", "He wants to leave Sunset Towers.", "He has lost his clues."] },
  { q: "What makes Judge Ford question whether Westing was actually murdered?", a: ["Westing had no enemies.", "No body was found.", "A powerful man like Westing could have arranged protection.", "The will never mentions a murderer.", "The police arrested a suspect."] },
  { q: "What does Judge Ford believe may be true about one heir?", a: ["The heir committed some other wrong against Westing.", "The heir wrote the will.", "The heir does not want the inheritance.", "The heir solved every clue.", "The heir plans to leave the country."] },
  { q: "Why does Judge Ford decide to investigate the heirs?", a: ["She wants to win before Sandy.", "She wants justice, not revenge, to guide the result.", "She wants to prove the will is illegal.", "She wants to help Grace.", "She wants to publish a story."] },
  { q: "What do Angela and Sydelle discover at Sydelle’s apartment?", a: ["The clues have been replaced.", "A stranger is waiting.", "The door is open and Sydelle’s notebook is gone.", "The apartment is empty.", "A message from Westing is on the table."] },
  { q: "How do the tenants begin communicating publicly in Sunset Towers?", a: ["They leave notes on the elevator wall.", "They use the intercom.", "They meet in the lobby.", "They send letters through Crow.", "They post in the restaurant."] },
  { q: "Why do Angela and Sydelle plan to dress alike at Judge Ford’s party?", a: ["To confuse Grace.", "To test their idea about twins.", "To hide from the thief.", "To look like Westing’s daughters.", "To distract the heirs."] },
];

function LiteratureMaterial({ kind }: { kind: string }) {
  return (
    <section className="full-material" id="selected-material">
      <div className="material-title-row">
        <div><span>THE WESTING GAME · CHAPTER 8</span><h2>{kind}</h2></div>
        <button onClick={() => printCurrentPage()}>Print this material</button>
      </div>

      {kind === "Vocabulary List" && (
        <>

          <div className="vocab-table" role="table" aria-label="Chapter 8 vocabulary">
            <div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>
            {vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}
          </div>
        </>
      )}

      {kind === "Vocabulary Test" && (
        <div className="vocabulary-test">
          <section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>
            {vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>
            {vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}
          </section>
          <section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might a <strong>clandestine</strong> act or a deliberate <strong>subterfuge</strong> incriminate one of the heirs? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section>
        </div>
      )}

      {kind === "Quiz" && (
        <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>
      )}

      {kind === "Short Answer" && (
        <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 8.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s notebook valuable to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Compare Theo’s approach to the game with Judge Ford’s approach. What does each person want to do?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>How does the theft of Sydelle’s notebook increase suspicion and tension among the heirs?</h3><div className="writing-lines" /></li></ol></>
      )}

      {kind === "Essay" && (
        <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt with your group.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does Sydelle change from an ignored tenant into an important heir?</li><li>Compare cooperation and competition in Chapter 8.</li><li>How does the stolen notebook create suspense?</li><li>Why is Judge Ford concerned about justice rather than revenge?</li><li>How does the “twin” idea show the importance of wordplay in the game?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Should the heirs share their clues? Explain why or why not.</li><li>Can a competition be fair when the prize is extremely valuable?</li></ol></div></div><div className="writing-lines long" /></>
      )}

      {kind === "Teacher Materials" && (
        <div className="teacher-key">
          <h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the English definitions or accurate Korean meanings from the vocabulary list.</p><p><strong>Part C sample:</strong> A clandestine theft could incriminate an heir because it shows secret access to Sydelle’s apartment and a motive to obtain her transcription. However, the act might also be a subterfuge designed to make an innocent person appear guilty.</p>
          <h3>Quiz Answer Key</h3><div className="answer-strip">{["1. B", "2. A", "3. C", "4. B", "5. C", "6. A", "7. B", "8. C", "9. A", "10. B"].map((answer) => <b key={answer}>{answer}</b>)}</div>
          <h3>Short-Answer Sample Answers</h3>
          <ol><li>Sydelle’s notebook contains her shorthand copy of the will. The exact wording may contain clues that the heirs cannot remember.</li><li>Theo wants the heirs to cooperate by pooling their clues. Judge Ford prefers to investigate independently so that justice—not Westing’s revenge—guides the outcome.</li><li>The theft proves that someone will invade another heir’s private space to gain an advantage. It makes the heirs less willing to trust one another.</li></ol>
          <h3>Teaching Notes</h3><ul><li>Focus: cooperation versus competition, justice versus revenge, and rising suspense.</li><li>Ask students to support each answer with a Chapter 8 event.</li><li>Simpler version: give students the word bank <em>notebook, will, clues, trust, justice</em>.</li></ul>
          <h3>Essay Talking Points</h3><p>Strong responses should explain how the notebook changes Sydelle’s social position, how secrecy increases tension, and how Judge Ford introduces a moral question about the game.</p>
        </div>
      )}
    </section>
  );
}

const chapter7Vocabulary = [
  ["stipulation", "a condition or requirement stated in an agreement", "규정, 조건"],
  ["beneficiary", "a person who receives money or property", "수혜자, 상속인"],
  ["disburse", "to pay out money from a fund", "지급하다"],
  ["forfeit", "to lose or give up something as a penalty", "몰수당하다, 포기하다"],
  ["incompetence", "lack of the ability needed to do something successfully", "무능력"],
  ["contemplate", "to think carefully about something", "숙고하다"],
  ["scrutinize", "to examine something very carefully", "면밀히 조사하다"],
  ["ambiguous", "having more than one possible meaning", "모호한"],
  ["implicate", "to show that someone may be involved in wrongdoing", "연루시키다"],
  ["adversary", "a person or group that competes against another", "상대, 적수"],
];

const chapter7Quiz = [
  { q: "How many teams of heirs are formed?", a: ["Four", "Six", "Eight", "Ten", "Sixteen"] },
  { q: "Which pair is absent when the teams are announced?", a: ["Jake Wexler and Madame Hoo", "Turtle and Flora Baumbach", "Judge Ford and Sandy", "Angela and Sydelle", "Crow and Otis Amber"] },
  { q: "How much money does each team present receive?", a: ["$1,000", "$5,000", "$10,000", "$20,000", "$100,000"] },
  { q: "What does each team receive with its money?", a: ["A key to the mansion", "A set of word clues", "A copy of Westing’s diary", "A map of Sunset Towers", "A list of suspects"] },
  { q: "Why do Angela and Sydelle pay close attention to the other heirs?", a: ["They want to identify every chess player.", "They hope to learn the other teams’ clues.", "They plan to leave the game.", "They suspect the lawyer is lying.", "They want to protect Turtle."] },
  { q: "What unusual name does Otis use for his partnership with Crow?", a: ["Doctor and Judge", "Mother and Son", "King Amber and Queen Crow", "North and South", "Sun and Moon"] },
  { q: "What important request does Ed Plum refuse?", a: ["A larger check", "A different partner", "A copy of the will", "Permission to leave", "A police investigation"] },
  { q: "Why is Sydelle’s shorthand especially valuable?", a: ["It records the wording of the will.", "It reveals the stock prices.", "It identifies the murderer.", "It translates Madame Hoo’s words.", "It contains Westing’s signature."] },
  { q: "What warning does the will give the heirs?", a: ["The house will be sold.", "Not everyone is who they say they are.", "Only one team received real clues.", "The game will end that night.", "The lawyer is the murderer."] },
  { q: "What activity quietly continues during the reading and discussion?", a: ["A stock-market broadcast", "A chess game", "A police interview", "A card game", "A secret vote"] },
];

function Chapter7Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch7 ", "");
  return <section className="full-material" id="selected-material">
    <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 7</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
    {section === "Vocabulary List" && <><div className="vocab-table" role="table" aria-label="Chapter 7 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter7Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
    {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>{chapter7Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter7Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How might an <strong>ambiguous</strong> clue <strong>implicate</strong> an innocent heir? Explain in 2–3 sentences.</p><div className="writing-lines long-answer" /></section></div>}
    {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter7Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
    {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 7.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>Why is Sydelle’s shorthand record important to the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>How does pairing the heirs increase both cooperation and conflict?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the warning about false identities add to the mystery?</h3><div className="writing-lines" /></li></ol></>}
    {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the structure of the will turn inheritance into a competition?</li><li>Analyze the meaning of “It’s not what you have, it’s what you don’t have that counts.”</li><li>How does Chapter 7 develop the theme of uncertain identity?</li><li>Why is Sydelle’s decision to record the will important to the plot?</li><li>How does the unfinished chess game create suspense or foreshadowing?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Would you trust a randomly assigned partner in a high-stakes game?</li><li>Does competition encourage clever thinking or dishonest behavior?</li></ol></div></div><div className="writing-lines long" /></>}
    {section === "Teacher Materials" && <div className="teacher-key"><h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the definitions or accurate Korean meanings from the Chapter 7 vocabulary list.</p><p><strong>Part C sample:</strong> An ambiguous clue can have several meanings, so an heir may interpret it as another person’s name. Without stronger evidence, that interpretation could wrongly implicate an innocent player.</p><h3>Quiz Answer Key</h3><div className="answer-strip">{["1. C", "2. A", "3. C", "4. B", "5. B", "6. C", "7. C", "8. A", "9. B", "10. B"].map(answer => <b key={answer}>{answer}</b>)}</div><h3>Short-Answer Sample Answers</h3><ol><li>Sydelle recorded the will in shorthand while everyone else only listened. Her notes may preserve exact wording that contains hidden clues.</li><li>Each heir must cooperate with a partner, but every pair competes against the other teams. This arrangement creates alliances while also encouraging secrecy.</li><li>The warning makes every character’s identity seem uncertain. It encourages readers and heirs to question appearances and possible disguises.</li></ol><h3>Teaching Notes</h3><ul><li>Focus: rules of the game, paired competition, unreliable appearances, and wordplay.</li><li>Ask students to track what each team receives and what information remains missing.</li><li>Simpler version word bank: <em>will, partner, clues, shorthand, identity</em>.</li></ul><h3>Essay Talking Points</h3><p>Strong responses should connect the will’s rules to the novel’s larger ideas about greed, trust, identity, and gamesmanship.</p></div>}
  </section>;
}

const chapter9Vocabulary = [
  ["anonymous", "having an unknown or undisclosed identity", "익명의"],
  ["coax", "to gently persuade someone to do something", "달래어 설득하다"],
  ["manipulate", "to influence someone cleverly or unfairly", "조종하다"],
  ["relinquish", "to give up possession or control of something", "포기하다, 넘겨주다"],
  ["solicit", "to ask for or try to obtain something", "요청하다, 구하다"],
  ["speculate", "to form a theory without firm evidence", "추측하다"],
  ["incentive", "something that motivates a person to act", "동기, 유인책"],
  ["deception", "the act of making someone believe something untrue", "속임, 기만"],
  ["conspicuous", "easy to notice or attracting attention", "눈에 띄는"],
  ["litigation", "the process of resolving a dispute in court", "소송"],
];

const chapter9Quiz = [
  { q: "Where do the tenants begin posting messages to one another?", a: ["On the elevator wall", "Inside the game room", "At the coffee-shop counter", "On Judge Ford’s door", "In the newspaper"] },
  { q: "What missing item does Sydelle ask to have returned?", a: ["Her crutch", "Her shorthand notebook", "Her purple dress", "Her clue envelope", "Her apartment key"] },
  { q: "Who invites the heirs to a party?", a: ["Judge Ford", "Grace Wexler", "Flora Baumbach", "Sydelle Pulaski", "Turtle Wexler"] },
  { q: "What have Turtle and Flora just finished arranging?", a: ["A meeting with the lawyer", "A search of the mansion", "Their stock-market order", "A new chess game", "A dinner at Hoo’s restaurant"] },
  { q: "How does Grace behave toward Turtle when she wants information?", a: ["She treats Turtle with unusual kindness.", "She threatens to take away Turtle’s money.", "She asks Judge Ford to question Turtle.", "She ignores Turtle completely.", "She offers Turtle a new bicycle."] },
  { q: "Why is Grace suddenly interested in Turtle?", a: ["She wants Turtle to attend the party.", "She wants Turtle to reveal her team’s clues.", "She wants Turtle to apologize to Angela.", "She wants help finding Sydelle’s notebook.", "She wants advice about the stock market."] },
  { q: "How does Turtle respond to Grace’s attempt?", a: ["She gives Grace one clue.", "She invents a false clue.", "She refuses to share her clues.", "She asks Flora for permission.", "She leaves the game."] },
  { q: "What do Angela and Sydelle plan to do at Judge Ford’s party?", a: ["Question every guest separately", "Hide their clues in the kitchen", "Watch the chessboard all evening", "Dress alike", "Pretend that the notebook has returned"] },
  { q: "Why do Angela and Sydelle plan to look alike?", a: ["To embarrass Grace", "To test their theory about twins", "To confuse the newspaperman", "To imitate Violet Westing", "To avoid answering questions"] },
  { q: "What past conflict does Judge Ford learn about Mr. Hoo and Sam Westing?", a: ["They competed in a chess tournament.", "Westing fired Hoo from the paper mill.", "Hoo accused Westing of stealing a restaurant recipe.", "They argued about Sunset Towers.", "Hoo sued Westing over a disposable-diaper invention."] },
];

function Chapter9Material({ kind }: { kind: string }) {
  const section = kind.replace("Ch9 ", "");
  return (
    <section className="full-material" id="selected-material">
      <div className="material-title-row"><div><span>THE WESTING GAME · CHAPTER 9 · LOST AND FOUND</span><h2>{section}</h2></div><button onClick={() => printCurrentPage()}>Print this material</button></div>
      {section === "Vocabulary List" && <><div className="vocab-table" role="table" aria-label="Chapter 9 vocabulary"><div className="vocab-head" role="row"><b>No.</b><b>Word</b><b>English definition</b><b>Korean meaning</b></div>{chapter9Vocabulary.map((word, index) => <div className="vocab-row" role="row" key={word[0]}><span>{index + 1}</span><strong>{word[0]}</strong><span>{word[1]}</span><span>{word[2]}</span></div>)}</div></>}
      {section === "Vocabulary Test" && <div className="vocabulary-test"><section className="test-part"><span>PART A</span><h3>Write the Meaning</h3><p>Write the meaning of each word in English or Korean.</p>{chapter9Vocabulary.slice(0, 5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 1}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part"><span>PART B</span><h3>Make Your Own Sentences</h3><p>Write one complete original sentence using each word.</p>{chapter9Vocabulary.slice(5).map((word, index) => <div className="test-word" key={word[0]}><b>{index + 6}. {word[0]}</b><span className="sentence-lines" /></div>)}</section><section className="test-part part-c"><span>PART C</span><h3>Short Answer</h3><p>How does Grace try to <strong>manipulate</strong> Turtle, and why does Turtle refuse to <strong>relinquish</strong> her clues?</p><div className="writing-lines long-answer" /></section></div>}
      {section === "Quiz" && <><p className="instructions">Choose the best answer for each question.</p><ol className="question-list">{chapter9Quiz.map((item, index) => <li key={item.q}><h3><span className="question-number">{index + 1}.</span>{item.q}</h3><ol className="choice-list">{item.a.map((choice, choiceIndex) => <li key={choice}><span className="choice-label">{String.fromCharCode(65 + choiceIndex)}.</span>{choice}</li>)}</ol></li>)}</ol></>}
      {section === "Short Answer" && <><p className="instructions">Answer each question in 2–3 complete sentences. Use details from Chapter 9.</p><ol className="question-list short-list"><li><h3><span className="question-number">1.</span>How does the elevator wall change communication among the heirs?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">2.</span>Why does Grace’s sudden kindness fail to persuade Turtle?</h3><div className="writing-lines" /></li><li><h3><span className="question-number">3.</span>What does the lawsuit between Mr. Hoo and Westing reveal about Hoo’s possible motive?</h3><div className="writing-lines" /></li></ol></>}
      {section === "Essay" && <><p className="instructions">Choose one literary prompt and write a well-developed paragraph. Then discuss one discussion prompt.</p><div className="essay-grid"><div><span>LITERARY QUESTIONS</span><ol><li>How does the elevator wall become a symbol of both communication and secrecy?</li><li>Analyze Grace’s attempt to obtain Turtle’s clues.</li><li>How does Turtle show independence and strategic thinking?</li><li>Why does the chapter reveal Mr. Hoo’s lawsuit at this point in the story?</li><li>How does the twins theory build suspense before Judge Ford’s party?</li></ol></div><div><span>DISCUSSION QUESTIONS</span><ol start={6}><li>Is it ever acceptable to use kindness mainly to get information?</li><li>Would sharing clues make the game fairer or more dangerous?</li></ol></div></div><div className="writing-lines long" /></>}
      {section === "Teacher Materials" && <div className="teacher-key"><h3>Vocabulary Test Key</h3><p><strong>Part A:</strong> Accept the definitions or accurate Korean meanings from the Chapter 9 vocabulary list.</p><p><strong>Part C sample:</strong> Grace treats Turtle with unusual tenderness because she wants Turtle’s clues. Turtle recognizes that the kindness is not sincere and refuses to give up her team’s information.</p><h3>Quiz Answer Key</h3><div className="answer-strip">{["1. A", "2. B", "3. A", "4. C", "5. A", "6. B", "7. C", "8. D", "9. B", "10. E"].map((answer) => <b key={answer}>{answer}</b>)}</div><h3>Short-Answer Sample Answers</h3><ol><li>The elevator wall becomes a public message board. It helps the heirs communicate, but anonymous notes also allow secrecy and increase suspicion.</li><li>Grace’s kindness fails because Turtle understands that her mother wants the clues, not a closer relationship. Turtle protects both her information and her independence.</li><li>Mr. Hoo sued Westing because he believed Westing stole his disposable-diaper invention. This history gives Hoo a possible motive for anger or revenge.</li></ol><h3>Teaching Notes</h3><ul><li>Focus: sincere versus manipulative behavior, public messages versus hidden identities, and the development of possible motives.</li><li>Ask students to identify what each character wants before judging the character’s actions.</li><li>Simpler version word bank: <em>notebook, elevator, clues, kindness, lawsuit</em>.</li></ul><h3>Essay Talking Points</h3><p>Strong responses should connect specific Chapter 9 actions to the larger themes of trust, competition, identity, and manipulation.</p></div>}
    </section>
  );
}

type SiteFocus = "literature" | "vocabulary" | "speaking" | "writing";

const SITE_FOCUS: SiteFocus = "writing";

const siteConfigs = {
  literature: {
    title: "Literature Learning Studio",
    mark: "L",
    eyebrow: "Literature teaching materials",
    heading: "Read deeply,\nteach clearly.",
    intro: "The Westing Game vocabulary, quizzes, short-answer practice, essays, and teacher materials—organized by chapter.",
    footer: "Vocabulary · Quiz · Short Answer · Essay · Teacher Materials",
    catalog: "Literature" as Catalog,
    types: ["All", "Vocabulary", "Quiz", "Short Answer", "Essay", "Teacher Materials"],
    matches: (resource: Resource) => resource.catalog === "Literature",
  },
  vocabulary: {
    title: "TOEFL Vocabulary Studio",
    mark: "V",
    eyebrow: "TOEFL vocabulary materials",
    heading: "Learn words,\nprint with ease.",
    intro: "Vocabulary lists, two-part student tests, cumulative review sets, and teacher answer keys from the original studio.",
    footer: "Vocabulary Lists · Student Tests · Review Tests · Answer Keys",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Vocabulary",
  },
  speaking: {
    title: "TOEFL Speaking Studio",
    mark: "S",
    eyebrow: "TOEFL speaking materials",
    heading: "Plan clearly,\nspeak confidently.",
    intro: "Interview, preference, and abstract-question lessons with separate printable student sheets and teacher resources.",
    footer: "Student Sheets · Teacher Resources · Model Answers · Useful Clues",
    catalog: "TOEFL" as Catalog,
    types: ["All"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && resource.subcategory === "Speaking",
  },
  writing: {
    title: "TOEFL Writing Studio",
    mark: "W",
    eyebrow: "TOEFL writing materials",
    heading: "Build ideas,\nwrite effectively.",
    intro: "Build a Sentence, Academic Discussion, and Email Writing lessons with copy-friendly student pages and separate teacher materials.",
    footer: "Build a Sentence · Discussion Writing · Email Writing · Student Pages · Teacher Pages",
    catalog: "TOEFL" as Catalog,
    types: ["All", "Build a Sentence", "Discussion Writing", "Email Writing", "TOEFL Reading"],
    matches: (resource: Resource) => resource.catalog === "TOEFL" && (resource.subcategory === "Build a Sentence" || resource.subcategory === "Discussion Writing" || resource.subcategory === "Email Writing"),
  },
} as const;

export default function Home() {
  const config = siteConfigs[SITE_FOCUS];
  const siteResources = useMemo(() => resources.filter((resource) => config.matches(resource) && resource.contentKey), [config]);
  const hasAutoPrintedRef = useRef(false);
  const [subcategory, setSubcategory] = useState("All");
  const [query, setQuery] = useState("");
  const [reading, setReading] = useState("1");
  const isReading = subcategory === "TOEFL Reading";
  const [selectedResource, setSelectedResource] = useState<Resource>(siteResources[0]);

  const visibleResources = useMemo(() => siteResources.filter((resource) => {
    const matchesType = subcategory === "All" || resource.subcategory === subcategory;
    const text = `${resource.title} ${resource.detail} ${resource.subcategory}`.toLowerCase();
    return matchesType && text.includes(query.toLowerCase());
  }), [siteResources, subcategory, query]);

  const previewResource = visibleResources.includes(selectedResource) ? selectedResource : visibleResources[0] ?? selectedResource;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("reading")) {
      setReading(params.get("reading") || "1");
      setSubcategory("TOEFL Reading");
      window.setTimeout(() => document.getElementById("library")?.scrollIntoView(), 0);
      if (params.get("print") === "1" && window.self === window.top) {
        window.setTimeout(() => {
          if (hasAutoPrintedRef.current) return;
          hasAutoPrintedRef.current = true;
          printCurrentPage({key:"printReading",value:params.get("view")==="answers"?"answers":"questions"});
        }, 800);
      }
      return;
    }
    const material = params.get("material");
    const requestedResource = params.get("resource");
    const laterDiscussionMaterial = /^discussion-lesson-(23|24|25|26|27|28|30|31|32|33|34|35|36|37|38|39|40|41|42)$/.test(material ?? "");
    const revisionMaterial = material?.match(/^revision-lesson-([1-3])$/)?.[1];
    const emailQuestion = material?.match(/^email-question-([1-9]|[12][0-9]|30)$/)?.[1];
    if (!requestedResource && !laterDiscussionMaterial && !revisionMaterial && !emailQuestion && material !== "template" && material !== "build-a-sentence-1" && material !== "template-2-lesson-21" && material !== "template-2-lesson-22" && material !== "incorporating-lesson-20" && material !== "incorporating-lesson-19" && material !== "agreement-1" && material !== "incorporating" && material !== "incorporating-lesson-1" && material !== "incorporating-lesson-2" && material !== "incorporating-lesson-3" && material !== "incorporating-lesson-4" && material !== "incorporating-lesson-5" && material !== "incorporating-lesson-6" && material !== "incorporating-lesson-7" && material !== "incorporating-lesson-8" && material !== "incorporating-lesson-9" && material !== "incorporating-lesson-10" && material !== "incorporating-lesson-11" && material !== "incorporating-lesson-12" && material !== "incorporating-lesson-13" && material !== "incorporating-lesson-14" && material !== "incorporating-lesson-15" && material !== "incorporating-lesson-16" && material !== "incorporating-lesson-17" && material !== "incorporating-lesson-18" && material !== "university-spending" && material !== "animals-in-zoos" && material !== "email-writing-lesson-1" && material !== "email-writing-lesson-2" && material !== "email-writing-lesson-3" && material !== "email-writing-lesson-4" && material !== "formal-email-writing-lesson-1" && material !== "recommendation-lesson-1" && material !== "recommendation-lesson-2") return;
    const contentKey = (requestedResource === "TOEFL Writing Lesson 23" ? "TOEFL Writing University Spending" : requestedResource) ?? (emailQuestion ? `TOEFL Email Question ${emailQuestion}` : revisionMaterial ? `TOEFL Writing Revision Lesson ${revisionMaterial}` : material === "template" ? "TOEFL Writing Basic Templates" : material === "build-a-sentence-1" ? "TOEFL Build a Sentence 1" : material === "template-2-lesson-21" ? "TOEFL Writing Template 2 Lesson 21" : material === "template-2-lesson-22" ? "TOEFL Writing Template 2 Lesson 22" : material === "incorporating-lesson-20" ? "TOEFL Writing Incorporating Lesson 20" : material === "incorporating-lesson-19" ? "TOEFL Writing Incorporating Lesson 19" : material === "agreement-1" ? "TOEFL Writing Agreement 1" : material === "incorporating" ? "TOEFL Writing Incorporating" : material === "incorporating-lesson-1" ? "TOEFL Writing Incorporating Lesson 1" : material === "incorporating-lesson-2" ? "TOEFL Writing Incorporating Lesson 2" : material === "incorporating-lesson-3" ? "TOEFL Writing Incorporating Lesson 3" : material === "incorporating-lesson-4" ? "TOEFL Writing Incorporating Lesson 4" : material === "incorporating-lesson-5" ? "TOEFL Writing Incorporating Lesson 5" : material === "incorporating-lesson-6" ? "TOEFL Writing Incorporating Lesson 6" : material === "incorporating-lesson-7" ? "TOEFL Writing Incorporating Lesson 7" : material === "incorporating-lesson-8" ? "TOEFL Writing Incorporating Lesson 8" : material === "incorporating-lesson-9" ? "TOEFL Writing Incorporating Lesson 9" : material === "incorporating-lesson-10" ? "TOEFL Writing Incorporating Lesson 10" : material === "incorporating-lesson-11" ? "TOEFL Writing Incorporating Lesson 11" : material === "incorporating-lesson-12" ? "TOEFL Writing Incorporating Lesson 12" : material === "incorporating-lesson-13" ? "TOEFL Writing Incorporating Lesson 13" : material === "incorporating-lesson-14" ? "TOEFL Writing Incorporating Lesson 14" : material === "incorporating-lesson-15" ? "TOEFL Writing Incorporating Lesson 15" : material === "incorporating-lesson-16" ? "TOEFL Writing Incorporating Lesson 16" : material === "incorporating-lesson-17" ? "TOEFL Writing Incorporating Lesson 17" : material === "incorporating-lesson-18" ? "TOEFL Writing Incorporating Lesson 18" : material === "university-spending" ? "TOEFL Writing University Spending" : material === "animals-in-zoos" ? "TOEFL Writing Animals in Zoos" : material === "email-writing-lesson-1" ? "TOEFL Email Writing Lesson 1" : material === "email-writing-lesson-2" ? "TOEFL Email Writing Lesson 2" : material === "email-writing-lesson-3" ? "TOEFL Email Writing Lesson 3" : material === "email-writing-lesson-4" ? "TOEFL Email Writing Lesson 4" : material === "formal-email-writing-lesson-1" ? "TOEFL Formal Email Writing Lesson 1" : material === "recommendation-lesson-1" ? "TOEFL Recommendation Lesson 1" : material === "discussion-lesson-23" ? "TOEFL Writing University Spending" : material === "discussion-lesson-24" ? "TOEFL Writing Lesson 24" : material === "discussion-lesson-25" ? "TOEFL Writing Lesson 25" : material === "discussion-lesson-26" ? "TOEFL Writing Lesson 26" : material === "discussion-lesson-27" ? "TOEFL Writing Lesson 27" : material === "discussion-lesson-28" ? "TOEFL Writing Lesson 28" : material === "discussion-lesson-30" ? "TOEFL Writing Lesson 30" : material === "discussion-lesson-31" ? "TOEFL Writing Lesson 31" : material === "discussion-lesson-32" ? "TOEFL Writing Lesson 32" : material === "discussion-lesson-33" ? "TOEFL Writing Lesson 33" : material === "discussion-lesson-34" ? "TOEFL Writing Lesson 34" : material === "discussion-lesson-35" ? "TOEFL Writing Lesson 35" : material === "discussion-lesson-36" ? "TOEFL Writing Lesson 36" : material === "discussion-lesson-37" ? "TOEFL Writing Lesson 37" : material === "discussion-lesson-38" ? "TOEFL Writing Lesson 38" : material === "discussion-lesson-39" ? "TOEFL Writing Lesson 39" : material === "discussion-lesson-40" ? "TOEFL Writing Lesson 40" : material === "discussion-lesson-41" ? "TOEFL Writing Lesson 41" : material === "discussion-lesson-42" ? "TOEFL Writing Lesson 42" : "TOEFL Recommendation Lesson 2");
    const lesson = siteResources.find((resource) => resource.contentKey === contentKey);
    if (!lesson) return;
    setSubcategory(lesson.subcategory);
    setQuery("");
    setSelectedResource(lesson);
    window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ block: "start" }), 0);
    if (params.get("print") === "1" && window.self === window.top) {
      const printSetting = readPrintSetting(params);
      window.setTimeout(() => {
        if (hasAutoPrintedRef.current) return;
        hasAutoPrintedRef.current = true;
        printCurrentPage(printSetting);
      }, 800);
    }
  }, [siteResources]);

  const chooseSubcategory = (nextSubcategory: string) => {
    if (nextSubcategory === subcategory) return;
    if (nextSubcategory === "TOEFL Reading" || isReading) {
      setQuery("");
      const id = new URLSearchParams(window.location.search).get("reading") || reading;
      setReading(id);
      const suffix = nextSubcategory === "TOEFL Reading" ? "?reading="+encodeURIComponent(id) : "";
      window.history.replaceState(null, "", window.location.pathname+suffix+"#library");
    }
    setSubcategory(nextSubcategory);
  };

  const openResource = (resource: Resource) => {
    setSelectedResource(resource);
    if (resource.contentKey === "TOEFL Writing Basic Templates") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template#selected-material`);
    }
    if (resource.contentKey === "TOEFL Writing School Security") {
      window.history.replaceState(null, "", `${window.location.pathname}?resource=${encodeURIComponent(resource.contentKey)}#selected-material`);
    }
    const revisionLesson = resource.contentKey?.match(/^TOEFL Writing Revision Lesson ([1-3])$/)?.[1];
    if (revisionLesson) {
      window.history.replaceState(null, "", `${window.location.pathname}?material=revision-lesson-${revisionLesson}#selected-material`);
    }
    const emailQuestion = resource.contentKey?.match(/^TOEFL Email Question (\d+)$/)?.[1];
    if (emailQuestion) {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-question-${emailQuestion}#selected-material`);
    }
    const laterDiscussionLesson = resource.contentKey?.match(/^TOEFL Writing Lesson (23|24|25|26|27|28|30|31|32|33|34|35|36|37|38|39|40|41|42)$/)?.[1];
    if (laterDiscussionLesson) {
      window.history.replaceState(null, "", `${window.location.pathname}?material=discussion-lesson-${laterDiscussionLesson}#selected-material`);
    }
    if (resource.contentKey === "TOEFL Build a Sentence 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=build-a-sentence-1#selected-material`);
    }
    if (resource.contentKey === "TOEFL Writing Template 2 Lesson 21") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-2-lesson-21#selected-material`);
    }
    if (resource.contentKey === "TOEFL Writing Template 2 Lesson 22") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=template-2-lesson-22#selected-material`);
    }
    if (resource.contentKey === "TOEFL Writing Incorporating Lesson 20") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-20#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 19") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-19#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Agreement 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=agreement-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-2#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 3") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-3#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 4") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-4#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 5") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-5#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 6") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-6#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 7") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-7#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 8") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-8#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 9") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-9#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 10") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-10#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 11") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-11#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 12") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-12#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 13") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-13#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 14") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-14#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 15") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-15#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 16") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-16#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 17") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-17#selected-material`);    } else if (resource.contentKey === "TOEFL Writing Incorporating Lesson 18") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=incorporating-lesson-18#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing University Spending") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=university-spending#selected-material`);
    } else if (resource.contentKey === "TOEFL Writing Animals in Zoos") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=animals-in-zoos#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-2#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 3") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-3#selected-material`);
    } else if (resource.contentKey === "TOEFL Email Writing Lesson 4") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=email-writing-lesson-4#selected-material`);
    } else if (resource.contentKey === "TOEFL Formal Email Writing Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=formal-email-writing-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 1") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-1#selected-material`);
    } else if (resource.contentKey === "TOEFL Recommendation Lesson 2") {
      window.history.replaceState(null, "", `${window.location.pathname}?material=recommendation-lesson-2#selected-material`);
    }
    window.setTimeout(() => document.getElementById("selected-material")?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  };

  return (
    <main data-selected-resource={previewResource.contentKey ?? previewResource.title}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${config.title} home`}><span className="brand-mark">{config.mark}</span><span>{config.title}</span></a>
        <nav aria-label="Main navigation"><a href="#library">Materials</a></nav>
        <a className="header-action" href="https://toefl-writing-test-2026.toefl-lab.chatgpt.site/lab.html" aria-label="Return to S/T Lab home">← S/T Lab Home</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>{config.heading.split("\n")[0]}<br /><em>{config.heading.split("\n")[1]}</em></h1>
          <div className="hero-actions"><a className="button primary" href="#library">Choose a lesson <span>→</span></a><a className="button day6-shortcut" href="?reading=1#library" onClick={event=>{event.preventDefault();chooseSubcategory("TOEFL Reading");document.getElementById("library")?.scrollIntoView();}}>TOEFL Reading <span>→</span></a></div>
        </div>
        <div className="hero-board" aria-hidden="true">
          <div className="book-cover"><strong>{config.mark}<br />CLASS<br />STUDIO</strong></div>
        </div>
      </section>

      <section className="library-section" id="library">
        <div className="library-heading"><div><h2>{isReading ? "TOEFL Reading" : "Choose materials"}</h2></div><label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isReading ? "Search reading lessons" : "Search materials"} aria-label="Search materials" /></label></div>
        <div className="level-row" role="group" aria-label="Choose material type">
          <span>MATERIAL TYPE</span>
          {config.types.map((item) => <button key={item} className={subcategory === item ? "active" : ""} onClick={() => chooseSubcategory(item)}>{item}</button>)}
        </div>
        {isReading && <ReadingMaterial initial={reading} query={query} clear={()=>setQuery("")} print={value=>printCurrentPage({key:"printReading",value})}/>}
        {!isReading && <ul className="resource-list" aria-label="Writing materials">
          {visibleResources.map((resource) => (
            <li key={resource.contentKey}>
              <button className="resource-row" onClick={() => openResource(resource)} aria-label={`Open ${resource.title}`} aria-pressed={previewResource === resource}>
                <span className="resource-row-title">{resource.title}</span>
                {subcategory === "All" && <span className="resource-row-type">{resource.subcategory}</span>}
                <span className="resource-row-arrow" aria-hidden="true">›</span>
              </button>
            </li>
          ))}
        </ul>}
        {!isReading && visibleResources.length === 0 && <p className="empty-state">No materials match your search.</p>}
        {visibleResources.length > 0 && (
          <aside className="material-preview" aria-live="polite">
            <div className="preview-main"><h3>{previewResource.title}</h3></div>
          </aside>
        )}
        {visibleResources.length > 0 && previewResource.catalog === "Literature" && (previewResource.contentKey?.startsWith("Ch7 ") ? <Chapter7Material kind={previewResource.contentKey} /> : previewResource.contentKey?.startsWith("Ch9 ") ? <Chapter9Material kind={previewResource.contentKey} /> : <LiteratureMaterial kind={previewResource.contentKey ?? previewResource.subcategory} />)}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 1" && <><ToeflDay1Material /><ToeflDay1Test /><ToeflDay1Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 2" && <><AdvancedDayMaterial day={2} /><AdvancedDayTest day={2} /><AdvancedDayAnswers day={2} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 3" && <><AdvancedDayMaterial day={3} /><AdvancedDayTest day={3} /><AdvancedDayAnswers day={3} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 4" && <><AdvancedDayMaterial day={4} /><AdvancedDayTest day={4} /><AdvancedDayAnswers day={4} /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 5" && <><ToeflDay5Material /><ToeflDay5Test /><ToeflDay5Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 6" && <><ToeflDay6Material /><ToeflDay6Test /><ToeflDay6Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 7" && <><ToeflDay7Material /><ToeflDay7Test /><ToeflDay7Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 8" && <><ToeflDay8Material /><ToeflDay8Test /><ToeflDay8Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 9" && <><ToeflDay9Material /><ToeflDay9Test /><ToeflDay9Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 10" && <><ToeflDay10Material /><ToeflDay10Test /><ToeflDay10Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Day 11" && <><ToeflDay11Material /><ToeflDay11Test /><ToeflDay11Answers /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 1-3" && <ReviewTestMaterial range="1-3" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 4-6" && <ReviewTestMaterial range="4-6" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Review Days 7-10" && <ReviewTestMaterial range="7-10" />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Environment Combined" && <><EnvironmentSpeakingMaterial teacher={false} /><EnvironmentSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Learning Languages Combined" && <><LanguageLearningSpeakingMaterial teacher={false} /><LanguageLearningSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Technology Combined" && <><TechnologySpeakingMaterial teacher={false} /><TechnologySpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Multiculturalism Combined" && <><MulticulturalismSpeakingMaterial teacher={false} /><MulticulturalismSpeakingMaterial teacher /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Preference Questions" && <><PreferenceSpeakingMaterial /><PreferenceSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Speaking Upper Intermediate Abstract Lesson 1" && <><UpperIntermediateAbstractSpeakingMaterial /><UpperIntermediateAbstractSpeakingTeacherMaterial /></>}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Build a Sentence 1" && <BuildSentenceMaterial onPrint={(value) => printCurrentPage({ key: "printBuildSentence", value })} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Agreement 1" && <AgreementLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating" && <IncorporatingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Basic Templates" && <BasicDiscussionTemplatesMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 1" && <IncorporatingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 2" && <IncorporatingLesson2Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 3" && <IncorporatingLesson3Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 4" && <IncorporatingLesson4Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 5" && <IncorporatingLesson5Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 6" && <LaterIncorporatingLessonMaterial lesson={6} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 7" && <LaterIncorporatingLessonMaterial lesson={7} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 8" && <LaterIncorporatingLessonMaterial lesson={8} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 9" && <LaterIncorporatingLessonMaterial lesson={9} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 10" && <LaterIncorporatingLessonMaterial lesson={10} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 11" && <LaterIncorporatingLessonMaterial lesson={11} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 12" && <LaterIncorporatingLessonMaterial lesson={12} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 13" && <IncorporatingLesson13Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 14" && <LaterIncorporatingLessonMaterial lesson={14} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 15" && <LaterIncorporatingLessonMaterial lesson={15} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 16" && <LaterIncorporatingLessonMaterial lesson={16} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 17" && <LaterIncorporatingLessonMaterial lesson={17} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Template 2 Lesson 21" && <TemplateTwoLesson21Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Template 2 Lesson 22" && <TemplateTwoLesson22Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 20" && <LaterIncorporatingLessonMaterial lesson={20} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 19" && <LaterIncorporatingLessonMaterial lesson={19} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Incorporating Lesson 18" && <LaterIncorporatingLessonMaterial lesson={18} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing University Spending" && <UniversitySpendingWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing School Security" && <LaterAcademicDiscussionLessonMaterial lesson={23} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 24" && <LaterAcademicDiscussionLessonMaterial lesson={24} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 25" && <LaterAcademicDiscussionLessonMaterial lesson={25} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 26" && <LaterAcademicDiscussionLessonMaterial lesson={26} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 27" && <LaterAcademicDiscussionLessonMaterial lesson={27} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 28" && <LaterAcademicDiscussionLessonMaterial lesson={28} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Animals in Zoos" && <AnimalsInZoosWritingMaterial />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 30" && <AdditionalWritingLessonMaterial lesson={30} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 31" && <AdditionalWritingLessonMaterial lesson={31} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 32" && <AdditionalWritingLessonMaterial lesson={32} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 33" && <AdditionalWritingLessonMaterial lesson={33} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 34" && <AdditionalWritingLessonMaterial lesson={34} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 35" && <AdditionalWritingLessonMaterial lesson={35} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 36" && <AdditionalWritingLessonMaterial lesson={36} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 37" && <AdditionalWritingLessonMaterial lesson={37} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 38" && <AdditionalWritingLessonMaterial lesson={38} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 39" && <AdditionalWritingLessonMaterial lesson={39} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 40" && <AdditionalWritingLessonMaterial lesson={40} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 41" && <AdditionalWritingLessonMaterial lesson={41} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Writing Lesson 42" && <AdditionalWritingLessonMaterial lesson={42} onPrint={printDiscussionWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey?.startsWith("TOEFL Writing Revision Lesson ") && <EssayRevisionMaterial number={Number(previewResource.contentKey.slice(-1))} onPrint={printDiscussionWriting} />}

        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 1" && <EmailWritingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 2" && <EmailWritingLesson2Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 3" && <EmailWritingLesson3Material />}
        {visibleResources.length > 0 && previewResource.contentKey?.startsWith("TOEFL Email Question ") && <EmailQuestionMaterial number={Number(previewResource.contentKey.slice("TOEFL Email Question ".length))} onPrint={printEmailWriting} />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Email Writing Lesson 4" && <EmailWritingLesson4Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Formal Email Writing Lesson 1" && <FormalEmailWritingLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 1" && <RecommendationLesson1Material />}
        {visibleResources.length > 0 && previewResource.contentKey === "TOEFL Recommendation Lesson 2" && <RecommendationLesson2Material />}
      </section>

    </main>
  );
}
