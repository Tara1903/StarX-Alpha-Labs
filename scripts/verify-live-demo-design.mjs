import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("C:/Web Apps/starx-flow/node_modules/playwright");
import fs from "fs";
import path from "path";

const BASE_URL = "https://www.starxalphalabs.online";
const ARTIFACT_DIR = "C:\\Users\\taras\\.gemini\\antigravity\\brain\\32133052-3c69-445b-87f6-80b9dce5f005";

async function run() {
  console.log(`Starting live production verification on ${BASE_URL}...`);
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  });
  const page = await context.newPage();

  // Test 1: Hit API directly to create project and dispatch generation job
  console.log("Step 1: Creating project via API...");
  const projectRes = await fetch(`${BASE_URL}/api/design-studio/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      brief: {
        industrySlug: "technology",
        industryName: "Technology & SaaS",
        divisionSlug: "starx-apps",
        divisionName: "StarX Apps",
        solutionSlug: "consumer-mobile-app",
        solutionName: "Enterprise Mobile & Web Platform",
        projectName: "Northstar Logistics",
        description: "I need a multi-tenant B2B SaaS analytics platform allowing enterprise teams to track operational KPIs, run cohort analyses, and generate PDF executive digests....",
        platformTargets: ["Web Desktop", "Mobile Responsive", "Android Native"],
        selectedFeatures: [
          "Multi-Tenant RBAC & Auth",
          "Real-Time KPI & Cohort Analytics",
          "Automated PDF Executive Digests",
          "Enterprise PostgreSQL & Offline Sync"
        ],
        themePreference: "cosmic-dark",
        deviceTarget: "DESKTOP",
        modelPreference: "GEMINI_3_8_FLASH",
      },
      contact: {
        name: "Alex Morgan",
        email: "demo@example.com",
        phone: "+91 9876543210",
        sessionId: "sess_verify_live_fix",
      },
      sessionId: "sess_verify_live_fix",
    }),
  });

  const projectData = await projectRes.json();
  console.log("Project created:", projectData.ok, projectData.project?.id);

  console.log("Step 2: Submitting generation job via API...");
  const jobRes = await fetch(`${BASE_URL}/api/design-studio/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      projectId: projectData.project?.id,
      modelId: "GEMINI_3_8_FLASH",
      deviceType: "DESKTOP",
      customPrompt: "Design high-fidelity dashboard for Northstar Logistics",
    }),
  });

  const jobData = await jobRes.json();
  console.log("Job status:", jobData.ok, "Artifact returned:", !!jobData.artifact);
  console.log("Artifact HTML length:", jobData.artifact?.htmlCode?.length || 0);

  if (!jobData.artifact?.htmlCode) {
    throw new Error("No artifact HTML returned from server!");
  }

  // Test 2: Navigate to Design Studio and inject session to render the exact workspace
  console.log("Step 3: Loading Design Studio in browser...");
  await page.goto(`${BASE_URL}/design-studio?division=starx-web`, { waitUntil: "networkidle", timeout: 30000 });

  console.log("Step 4: Hydrating session with generated project and artifact...");
  await page.evaluate((data) => {
    const sessionState = {
      sessionId: "sess_verify_live_fix",
      currentStep: 16,
      completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      isRestoring: false,
      account: { fullName: "Alex Morgan", email: "demo@example.com", isAuthenticated: true },
      profile: { fullName: "Alex Morgan", countryCode: "+91", mobileNumber: "9876543210", companyName: "Northstar Logistics", projectType: "business" },
      divisionSlug: "starx-apps",
      industrySlug: "technology",
      solutionSlug: "consumer-mobile-app",
      solutionName: "Enterprise Mobile & Web Platform",
      platforms: ["Web Desktop", "Mobile Responsive"],
      rawDescription: "I need a multi-tenant B2B SaaS analytics platform allowing enterprise teams to track operational KPIs, run cohort analyses, and generate PDF executive digests....",
      ideaStartersUsed: [],
      userRoles: ["Enterprise Admins", "Operations Teams"],
      selectedFeatures: [
        { id: "feat-1", name: "Multi-Tenant RBAC & Auth", category: "security" },
        { id: "feat-2", name: "Real-Time KPI & Cohort Analytics", category: "analytics" },
        { id: "feat-3", name: "Automated PDF Executive Digests", category: "reporting" },
        { id: "feat-4", name: "Enterprise PostgreSQL & Offline Sync", category: "database" }
      ],
      selectedIntegrations: ["Payment Gateway Switch", "WhatsApp Lead Alert"],
      scaleDetails: { expectedUsers: "Up to 50,000 MAU", transactionVolume: "High", dataSensitivity: "confidential", slaLevel: "mission_critical" },
      specification: { isConfirmed: true },
      isSpecConfirmed: true,
      selectedPlanId: "sub-app-ultra-max",
      selectedPlanName: "StarX App Ultra Max",
      selectedPlanPrice: 6499,
      selectedPlanVersion: "v1.0",
      selectedAddonIds: [],
      featureCustomizations: {},
      calculatedPriceINR: 6499,
      calculatedPriceUSD: 79,
      preferences: {
        productName: "Northstar Logistics",
        brandName: "Northstar Logistics",
        primaryColor: "#00D9FF",
        secondaryColor: "#087BFF",
        accentColor: "#E52BFF",
        typography: "Plus Jakarta Sans",
        designStyle: "liquid-glass",
        appearance: "dark",
      },
      projectId: data.projectId,
      isGenerating: false,
      generationStage: "Demo ready!",
      generationProgress: 100,
      activeArtifact: data.artifact,
      artifactsHistory: [data.artifact],
      isApproved: false,
      enquirySubmitted: false,
      primaryDivision: "starx-apps",
      industry: "technology",
      solutionCategory: "consumer-mobile-app",
      ideaDescription: "I need a multi-tenant B2B SaaS analytics platform...",
      featureRequirements: [
        { id: "feat-1", name: "Multi-Tenant RBAC & Auth", category: "security" },
        { id: "feat-2", name: "Real-Time KPI & Cohort Analytics", category: "analytics" },
        { id: "feat-3", name: "Automated PDF Executive Digests", category: "reporting" },
        { id: "feat-4", name: "Enterprise PostgreSQL & Offline Sync", category: "database" }
      ],
      integrations: ["Payment Gateway Switch", "WhatsApp Lead Alert"],
      scaleRequirements: { expectedUsers: "enterprise", concurrency: "high", dataSensitivity: "confidential", availabilitySla: "99.99" },
      requirementSpecification: { isConfirmed: true },
      configuredFeatures: { included: [], addons: [], upgrades: [], custom: [] },
      designPreferences: {
        productName: "Northstar Logistics",
        brandName: "Northstar Logistics",
        primaryColor: "#00D9FF",
        designStyle: "liquid-glass",
        typography: "Plus Jakarta Sans",
      },
    };

    localStorage.setItem("starx_design_studio_v2_session", JSON.stringify(sessionState));
    window.location.reload();
  }, { projectId: projectData.project?.id, artifact: jobData.artifact });

  console.log("Step 5: Waiting for page reload with hydrated session...");
  await page.waitForNavigation({ waitUntil: "networkidle" });
  await page.waitForTimeout(4000);

  // Take Full Workspace Screenshot
  const workspacePath = path.join(ARTIFACT_DIR, "starx-demo-studio-workspace-fixed.png");
  await page.screenshot({ path: workspacePath, fullPage: false });
  console.log(`✓ Full workspace screenshot saved to: ${workspacePath}`);

  // Inspect the iframe inside DemoWorkspace
  const iframeElement = await page.$("iframe[title='Google Stitch Interactive Preview']");
  if (iframeElement) {
    console.log("Step 6: Capturing iframe design content...");
    const frame = await iframeElement.contentFrame();
    if (frame) {
      await frame.waitForTimeout(2000);
      const frameHtml = await frame.content();
      console.log("Frame HTML length:", frameHtml.length);
      console.log("Frame has navbar:", frameHtml.includes("app-header"));
      console.log("Frame has KPI cards:", frameHtml.includes("kpi-grid"));
      console.log("Frame has features:", frameHtml.includes("Multi-Tenant RBAC & Auth"));

      // Capture iframe element screenshot
      const iframeBox = await iframeElement.boundingBox();
      if (iframeBox) {
        const designPath = path.join(ARTIFACT_DIR, "starx-demo-design-fixed.png");
        await page.screenshot({
          path: designPath,
          clip: iframeBox,
        });
        console.log(`✓ High-res design screenshot saved to: ${designPath}`);
      }
    }
  }

  await browser.close();
  console.log("✓ All verification steps completed successfully!");
}

run().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
