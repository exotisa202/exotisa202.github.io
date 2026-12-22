---
title: Fitness Tracker with Pulse Oximeter
description: Arduino-based wearable combining a pulse oximeter and ADXL345 accelerometer to stream heart rate, SpO₂, body temperature, step count, and calories burned over Bluetooth to a mobile phone.
url: https://youtu.be/6maFl8XwBV8
importance: 7
category: engineering
---

A hardware-software **Smart Fitness Tracker** developed for **CSE 316** at BUET that collects vital signs and motion metrics using embedded sensors and streams live readings to a smartphone over Bluetooth.

<div style="position:relative;width:100%;aspect-ratio:16/9;margin:1.5rem 0;border-radius:8px;overflow:hidden;border:1px solid var(--global-divider-color);">
  <iframe
    src="https://www.youtube-nocookie.com/embed/6maFl8XwBV8"
    title="CSE 316 Project — Smart Fitness Tracker Demo"
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
    style="position:absolute;inset:0;width:100%;height:100%;border:0;"
  ></iframe>
</div>

### Hardware & Components

- **Microcontroller:** Arduino (wired on a breadboard)
- **Pulse Oximeter Sensor:** Fingertip optical sensor for vital signs
- **Accelerometer:** **ADXL345** 3-axis motion sensor for step detection
- **Connectivity:** Bluetooth module streaming real-time readings to a phone screen

### Demo Overview

As walked through in the demo video:

1. **Vitals Monitoring (Pulse Oximeter):** Placing the **index fingertip** on the pulse oximeter sensor measures **heart rate (pulse rate)**, **blood oxygen level (SpO₂)**, and **body temperature**. The readings are transmitted wirelessly via the Bluetooth module and displayed live on the connected smartphone.
2. **Activity & Calorie Tracking (ADXL345):** Starting from rest (with counts initialized at `0`), walking triggers real-time **step counting** from the ADXL345 accelerometer. Cumulative **calories burned** are estimated continuously using a predefined rate of **0.04 kcal per step** and updated on the phone alongside the step total.

- **Course:** CSE 316 (BUET)
- **Technologies:** Embedded Systems, Arduino, Pulse Oximeter, ADXL345 Accelerometer, Bluetooth Module, Hardware-Software Integration

[Watch demo on YouTube](https://youtu.be/6maFl8XwBV8)
