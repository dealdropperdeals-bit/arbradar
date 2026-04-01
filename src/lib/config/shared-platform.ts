export const sharedPlatformConfig = {
  platformName: "Scanner Money Plan",
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "dealdropperdeals@gmail.com",
  billingEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "dealdropperdeals@gmail.com",
  contactEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "dealdropperdeals@gmail.com",
  deploymentLogPath: "docs/shared-scanner-deployment-log.md",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  enableDemoMode: process.env.NEXT_PUBLIC_ENABLE_DEMO_MODE !== "false",
};
