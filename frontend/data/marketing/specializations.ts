import { sitePath } from "@/lib/paths";

const asset = (path: string) => sitePath(path);

export type SpecializationCard = readonly [title: string, image: string, description: string];

export const specializationGroups = [
  {
    title: "Clinical Rehabilitation",
    cards: [
      ["Neuro Rehabilitation", asset("/assets/cards/neuro-rehabilitation.png"), "Restore movement, balance and daily function after neurological conditions, with graded practice that matches your current ability."],
      ["Orthopaedic Rehabilitation", asset("/assets/cards/orthopaedic-rehabilitation.png"), "Rebuild strength, mobility and confidence after bone, joint and muscle injuries, with a plan shaped around your daily demands."],
      ["Sports Rehabilitation", asset("/assets/cards/sports-rehabilitation.png"), "Return to training with progressive loading, movement control and sport-specific preparation after injury."],
      ["Post-Operative Rehabilitation", asset("/assets/cards/post-operative-rehabilitation.png"), "Protect healing tissue while restoring range, strength and independence after surgery, one clear milestone at a time."],
      ["Pain & Functional Rehabilitation", asset("/assets/cards/pain-functional-rehabilitation.png"), "Reduce the impact of pain on everyday activity and rebuild the movements that matter most to you."],
      ["Paediatric Rehabilitation", asset("/assets/cards/paediatric-rehabilitation.png"), "Support children's motor development with playful, goal-based practice that families can continue at home."],
      ["Geriatric Rehabilitation", asset("/assets/cards/geriatric-rehabilitation.png"), "Improve balance, strength and independence so older adults can move more safely through daily life."],
    ],
  },
  {
    title: "Exercise / Treatment Approaches",
    cards: [
      ["Fitness Training", asset("/assets/cards/fitness-training.png"), "Build capacity with structured exercise that supports recovery, energy and long-term activity."],
      ["Manual Therapy", asset("/assets/cards/manual-therapy.png"), "Hands-on techniques used when they help ease stiffness, improve movement and prepare you for active rehab."],
      ["Kinesiology Taping", asset("/assets/cards/kinesiology-taping.png"), "Supportive taping that can assist movement awareness and comfort during rehabilitation."],
      ["Dry Needling", asset("/assets/cards/dry-needling.png"), "A targeted technique used when clinically appropriate to reduce muscle-related pain and improve movement."],
      ["Instrument-Assisted Soft Tissue Manipulation", asset("/assets/cards/instrument-assisted-soft-tissue-manipulation.png"), "Instrument-assisted soft-tissue work to address restricted tissue and support better movement quality."],
      ["Cupping Therapy", asset("/assets/cards/cupping-therapy.png"), "A complementary soft-tissue approach used when it fits your assessment and recovery goals."],
      ["Spinal Manipulation", asset("/assets/cards/spinal-manipulation.png"), "Carefully selected spinal techniques to improve mobility when assessment shows they are appropriate."],
    ],
  },
  {
    title: "Care Delivery",
    cards: [
      ["Home-Based Rehabilitation", asset("/assets/cards/home-based-rehabilitation.png"), "Clinical rehabilitation delivered at home, with a structured plan that fits your space, routine and recovery goals."],
      ["Tele-Rehabilitation", asset("/assets/cards/tele-rehabilitation.png"), "Guided remote sessions for assessment follow-up, exercise coaching and progress review when in-person care is not practical."],
    ],
  },
] as const;
