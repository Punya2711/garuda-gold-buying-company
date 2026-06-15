/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  description: string;
}

export interface GoldRate {
  karat: number;
  label: string;
  ratePerGram: number; // Simulated rate based on standard Indian market (INR)
  purityDecimal: number;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
  goldWeight?: string;
  goldKarat?: string;
}

export interface StatsItem {
  value: string;
  numericValue: number;
  label: string;
  suffix: string;
}
