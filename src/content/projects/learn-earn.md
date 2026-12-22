---
title: LearnEarn
description: Server-rendered Java Spring Boot learning platform for students and teachers with role-based access, subject-based course discovery, enrollment, lectures, assignments, Q&A, and blogs.
img: /assets/img/projects/learn-earn-workflow.png
img_alt: Layered Spring Boot architecture and workflow diagram for LearnEarn showing role-based access, subject-based course discovery, enrollment, lectures and assignment submissions, and Q&A/blogs.
github: exotisa202/CSE-326---ISD-LearnAndEarn-
importance: 6
category: engineering
---

### Introduction

**LearnEarn** (Learn & Earn) is a server-rendered online learning platform built for **CSE 326 (Information System Design)** at BUET. It brings student and teacher workflows—course discovery, booking and enrollment, lectures, assignments, Q&A, and educational blogs—together inside a layered **Spring Boot** MVC application.

### System Workflow

1. **Role-Based Authentication & Profiles:** Registration, login, and profile management (`RegisterController`, `LoginController`, `ProfileController`, `WebSecurityConfig`, `UserSecurityService`) use **Spring Security** with BCrypt password encoding to separate **Student**, **Teacher**, and **Admin** flows.
2. **Subject-Based Course Discovery & Management:** Learners browse courses organized by subject (**Physics**, **Chemistry**, **Biology**, **Mathematics**, and library views), while teachers create and manage their own courses (`CourseController`, `course_add.html`, `course_teacher.html`, `course_delete.html`).
3. **Course Booking & Enrollment:** Students book and enroll in selected courses (`course_booking.html`, `course_enrolled.html`) to unlock their enrolled course workspace.
4. **Lectures, Assignments & Submissions:** Teachers publish lectures and assignments (`LectureController`, `AssignmentController`); students watch lectures (`lecture_watch.html`), review prompts (`assignment_open.html`), and submit coursework tracked through the `Submission` service and repository (`assignment_submitted.html`).
5. **Q&A Threads & Community Blogs:** Learners and instructors exchange questions and answers (`Quesans` model, service, and repository; `quesans_new.html`, `quesans_edit.html`) and publish articles through `BlogController` (`blogs.html`, `blog_new.html`).

### Layered Architecture & Tech Stack

- **Backend & Web Layer:** Java, Spring Boot, Spring MVC, and Thymeleaf server-rendered templates
- **Security:** Spring Security with BCrypt password hashing and role-based access control
- **Persistence:** Spring Data JPA backed by **MySQL** (development) and **H2** (ephemeral demo profile)
- **Local Synthetic Demo:** Self-contained demo mode launched via `sh ./run.sh` with seeded synthetic student and teacher accounts (`DemoSeeder.java`)

[View repository on GitHub](https://github.com/exotisa202/CSE-326---ISD-LearnAndEarn-)
