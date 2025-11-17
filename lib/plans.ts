export type PlanId = "basic" | "pro";
export type PlanDuration = "1d" | "7d" | "30d";

export const plans = {
  basic: {
    id: "basic" as PlanId,
    name: "Plano Basic",
    prices: {
      "1d": 15,
      "7d": 35,
      "30d": 75
    },
    features: [
      "Aimbot configurável",
      "ESP configurável",
      "No Recoil",
      "Troca rápida de arma",
      "120 FPS",
      "Resetar convidado",
      "Stream Mode"
    ]
  },
  pro: {
    id: "pro" as PlanId,
    name: "Plano Pro",
    prices: {
      "1d": 25,
      "7d": 55,
      "30d": 100
    },
    features: [
      "Aimbot configurável",
      "ESP configurável",
      "No Recoil",
      "Troca rápida de arma",
      "Recarregar arma rápido",
      "120 FPS",
      "AIMKILL",
      "Teleport 10m",
      "Kit médico rápido",
      "Speed",
      "Stream Mode"
    ]
  }
};
