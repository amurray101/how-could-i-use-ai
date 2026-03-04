import { mocksBatch2 } from './mocksBatch2';
import { mocksBatch3 } from './mocksBatch3';

export const devMocks = {
  ...mocksBatch2,
  ...mocksBatch3,
  farmer: {
    schedule: {
      monday: [
        {
          title: 'Check weather & plan field work',
          start: '06:00',
          end: '06:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review 10-day forecast, soil moisture data, and wind conditions to decide which fields to work and what tasks are feasible today.',
          ai_opportunity: {
            description:
              'Feed your county, crop stages, and soil moisture readings into Claude and ask for a prioritized daily work plan factoring in the forecast. It can cross-reference rain probability with spray windows and flag frost risks for tender crops.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Soil test interpretation & amendment calc',
          start: '07:00',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review lab results for pH, organic matter, N-P-K levels, and micronutrients across each field zone, then calculate lime and fertilizer application rates.',
          ai_opportunity: {
            description:
              'Upload your soil test PDF to Claude and ask it to summarize deficiencies by zone, recommend amendment rates (lbs/acre), and flag nutrient interactions like high pH blocking iron uptake. Paste results from multiple fields for a comparative table.',
            time_with_ai: '25 min',
            time_saved: 'Save ~90 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Equipment maintenance log review',
          start: '09:30',
          end: '10:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Check maintenance schedules for tractors, sprayers, and irrigation pumps. Order parts if service intervals are approaching.',
          ai_opportunity: {
            description:
              'Maintain a shared spreadsheet of equipment hours and service dates. Ask AI to flag machines approaching service intervals and generate parts order lists with supplier part numbers.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Google Sheets + Gemini',
              url: 'https://workspace.google.com/products/sheets/',
              free_tier: true,
            },
          },
        },
        {
          title: 'Scout east fields for pest pressure',
          start: '11:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Walk rows checking for aphid colonies, corn borer damage, fungal spots, and weed escapes. Photograph anything unusual for ID and record counts.',
          ai_opportunity: {
            ai_type: 'enhancer',
            enhancement_label: 'More accurate pest ID',
            description:
              'Snap photos of leaf damage or insects in the field and upload to Google Lens or a pest ID app. AI identifies the pest species, suggests economic thresholds, and recommends labeled chemistries or biocontrols for your crop.',
            time_with_ai: '2 hrs',
            time_saved: 'Same time',
            difficulty: 'easy',
            tool: {
              name: 'Google Lens',
              url: 'https://lens.google.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Call seed rep about fall cover crop pricing',
          start: '14:00',
          end: '14:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Discuss cereal rye and crimson clover seed availability and bulk pricing for fall planting across 200 acres.',
          ai_opportunity: {
            description:
              'Before the call, ask AI to generate a comparison of cover crop species by N fixation rate, winter hardiness for your zone, and typical seed cost per acre. Use this as a negotiation reference during the call.',
            time_with_ai: '5 min prep',
            time_saved: 'Save ~20 min of research',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Irrigation scheduling review',
          start: '06:00',
          end: '07:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review soil moisture sensor data, ET rates, and upcoming rain forecast to set pivot and drip schedules for the week.',
          ai_opportunity: {
            description:
              'Export sensor data and weather forecast into a spreadsheet, then ask AI to calculate optimal irrigation run times per zone balancing water cost, crop stage demand, and forecasted rainfall to avoid overwatering.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Crop rotation planning for next season',
          start: '08:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Plan 3-year rotation sequences balancing nitrogen fixers with heavy feeders while managing disease cycles and herbicide carryover windows.',
          ai_opportunity: {
            description:
              'Input your field history (last 3 years of crops per field, herbicide applications, and known disease issues) into Claude. Ask it to generate rotation options that maximize nutrient cycling, break pest cycles, and respect herbicide re-cropping intervals.',
            time_with_ai: '30 min',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Spray application on south fields',
          start: '10:30',
          end: '14:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Mix and apply post-emergence herbicide on 80 acres of soybeans. Calibrate sprayer nozzles, check wind speed, maintain buffer zones near waterways.',
          ai_opportunity: {
            description:
              'Use AI to double-check your tank mix calculations — input product rates, tank size, and field acres to get exact ounces per tank load. AI can also verify label restrictions for temperature, wind speed, and rain-free intervals.',
            time_with_ai: '5 min for calculations',
            time_saved: 'Save ~15 min + reduces mixing errors',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Update farm financial records',
          start: '15:00',
          end: '16:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Enter recent fuel purchases, seed invoices, and custom hire charges into QuickBooks. Reconcile farm checking account.',
          ai_opportunity: {
            description:
              'Photograph receipts and invoices with your phone, then use AI-powered OCR to extract amounts, dates, and categories automatically. AI can categorize expenses by Schedule F line items and flag unusual charges.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'QuickBooks',
              url: 'https://quickbooks.intuit.com',
              free_tier: false,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Morning livestock check & feeding',
          start: '06:00',
          end: '07:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Walk through barn and pastures checking cattle condition, water trough levels, fencing integrity, and distributing feed.',
          ai_opportunity: {
            description:
              'Use a health tracking app to log daily observations per animal (body condition, behavior, feed intake). AI can flag trends like gradual weight loss or reduced activity that may indicate illness before obvious symptoms appear.',
            time_with_ai: '5 min logging',
            time_saved: 'Save early detection of health issues',
            difficulty: 'easy',
            tool: {
              name: 'Cattle MAX',
              url: 'https://cattlemax.com',
              free_tier: false,
            },
          },
        },
        {
          title: 'Market price research & grain marketing',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Check CME futures, local basis levels, and USDA crop reports to decide whether to forward-contract, store, or sell current inventory.',
          ai_opportunity: {
            description:
              'Ask AI to summarize this week\'s USDA reports, compare current basis to 5-year averages for your county, and outline bull/bear arguments for corn and soybean prices. Use this analysis to make more informed marketing decisions.',
            time_with_ai: '15 min',
            time_saved: 'Save ~60 min of reading',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'FSA office meeting — conservation program',
          start: '10:00',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Meet with USDA Farm Service Agency about CRP enrollment, EQIP cost-share applications, and compliance documentation for conservation practices.',
          ai_opportunity: {
            description:
              'Before the meeting, ask AI to summarize current CRP rental rates for your county, EQIP payment schedules, and required documentation checklists. AI can also help draft the conservation practice narrative section of your application.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Fence repair on north pasture',
          start: '13:00',
          end: '16:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Replace broken T-posts, restring barbed wire on 400 feet of perimeter fence, and test electric fence charger output.',
          ai_opportunity: {
            description:
              'Minimal AI opportunity for hands-on physical work. However, AI can help estimate materials needed — input fence length, post spacing, and wire strands to get a materials list with quantities and approximate costs from local suppliers.',
            time_with_ai: '5 min for materials list',
            time_saved: 'Save ~10 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Review drone imagery of crop health',
          start: '06:30',
          end: '08:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Analyze NDVI maps from yesterday\'s drone flight to identify stressed zones, assess stand uniformity, and check for drainage issues.',
          ai_opportunity: {
            description:
              'Upload NDVI imagery to an AI-powered crop analytics platform that automatically delineates management zones, identifies stress patterns, and generates variable-rate application maps for fertilizer or replanting.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'advanced',
            tool: {
              name: 'Sentera',
              url: 'https://sentera.com',
              free_tier: false,
            },
          },
        },
        {
          title: 'Herbicide resistance planning',
          start: '08:30',
          end: '09:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review which weed species showed escapes this season. Plan mode-of-action rotations and add residual chemistry to next year\'s spray program.',
          ai_opportunity: {
            description:
              'List the weed species you\'re seeing escapes from and your herbicide history. AI can look up resistance risk by species, suggest mode-of-action rotation sequences, and identify new residual chemistries labeled for your crops.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Parts run & supply pickup in town',
          start: '10:00',
          end: '12:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Drive to co-op for fuel, hydraulic filters, and baling twine. Stop at elevator to check posted grain prices.',
          ai_opportunity: {
            description:
              'Before heading out, ask AI to compile your running parts/supply list into an optimized route — co-op, elevator, hardware store — with a consolidated shopping list sorted by stop to minimize time in town.',
            time_with_ai: '3 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write crop insurance adjustment notes',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Document hail damage from last week\'s storm with photos, yield estimates, and affected acreage for the insurance adjuster visit.',
          ai_opportunity: {
            description:
              'Upload your damage photos and field notes to Claude and ask it to draft a formal crop damage report including estimated yield loss percentage, affected acres, and growth stage at time of damage — formatted for your insurance company\'s requirements.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Weekly yield estimate update',
          start: '06:30',
          end: '08:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Walk fields counting ears per row, kernels per ear, and pod counts to update season yield projections against county averages.',
          ai_opportunity: {
            description:
              'Input your ear counts, kernel weights, and moisture readings. AI calculates projected bushels per acre using standard yield formulas, compares to USDA county estimates, and generates a P&L projection at current futures prices.',
            time_with_ai: '15 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Call with landlord about lease renewal',
          start: '09:00',
          end: '09:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Discuss cash rent rates for next year, share yield data to justify pricing, and negotiate terms for the 160-acre west farm.',
          ai_opportunity: {
            description:
              'Before the call, ask AI to pull comparable cash rent rates for your county from USDA NASS data, calculate return-on-land at projected yields, and generate talking points that balance fair rent with your profitability targets.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan next week\'s field work schedule',
          start: '10:00',
          end: '11:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Look at extended forecast, equipment availability, and crop timing to lay out next week\'s priorities: planting, spraying, harvesting, or maintenance.',
          ai_opportunity: {
            description:
              'Give AI your task backlog, equipment list, crew availability, and the 10-day forecast. It can generate an optimized weekly schedule that sequences weather-dependent tasks around rain days and clusters field work by location to minimize travel.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Bookkeeping & invoice follow-up',
          start: '13:00',
          end: '14:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Send invoices for custom baling work, follow up on overdue hay payments, and reconcile this week\'s expenses.',
          ai_opportunity: {
            description:
              'AI can draft professional follow-up emails for overdue invoices, generate invoice PDFs from your records, and categorize this week\'s expenses by farm enterprise (crops vs. livestock vs. custom work) for easier tax reporting.',
            time_with_ai: '30 min',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '48 hrs',
      total_with_ai: '36 hrs',
      time_saved: '12 hrs',
      enhanced_tasks: 3,
    },
    quick_wins: [
      {
        title: 'Upload a soil test to Claude for instant interpretation',
        description:
          'Take a photo of your most recent soil test results and upload it to Claude. Ask it to explain each value, flag deficiencies, and recommend amendment rates per acre. Takes 5 minutes, replaces an hour of manual lookup.',
        time_to_implement: '5 min',
        prompt:
          'I\'m uploading my soil test results for [field name/zone]. Please: 1) Explain what each value means in plain English 2) Flag any deficiencies or toxicities 3) Recommend specific amendment rates in lbs/acre for [crop type] 4) Note any nutrient interactions I should watch for',
      },
      {
        title: 'Ask Claude for a spray tank mix calculation',
        description:
          'Next time you\'re mixing chemicals, type in your product rate, tank size, and field acres. Claude will give you exact ounces per tank load and flag any label rate violations.',
        time_to_implement: '2 min',
        prompt:
          'I need to spray [product name] at a rate of [X oz/acre] on [Y acres]. My tank holds [Z gallons]. Calculate: 1) Exact ounces of product per tank load 2) Number of tank loads needed 3) Total product required. Flag if the rate exceeds the label maximum.',
      },
      {
        title: 'Generate a weed ID from a phone photo',
        description:
          'Photograph an unknown weed in your field with Google Lens. It will identify the species, tell you if it\'s resistant to common herbicides, and suggest control options for your crop.',
        time_to_implement: '1 min',
        prompt:
          'I found this weed in my [crop type] field in [state/region]. Please identify the species, tell me if it\'s known to be resistant to glyphosate or ALS inhibitors, and suggest the best control options that are labeled for use in [crop type].',
      },
    ],
  },

  marketer: {
    schedule: {
      monday: [
        {
          title: 'Review weekend analytics & metrics',
          start: '09:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull Google Analytics, social media insights, and email campaign metrics from the weekend. Check for anomalies in traffic, conversion rates, and engagement.',
          ai_opportunity: {
            description:
              'Export your GA4 and social metrics to a spreadsheet and ask Claude to identify statistically significant changes, correlate traffic spikes with specific posts or campaigns, and generate a summary paragraph for your Monday standup.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Team standup & weekly planning',
          start: '10:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Quick sync with marketing team on weekly priorities, campaign statuses, blocker escalation, and resource allocation.',
          ai_opportunity: {
            description:
              'Use AI to generate a structured agenda from last week\'s action items and this week\'s campaign calendar. After the meeting, paste your notes and have AI extract action items, owners, and deadlines into a formatted Slack message.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write blog post draft',
          start: '11:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Research topic, outline structure, write 1200-word blog post on industry trends for the company blog. Optimize for target keywords.',
          ai_opportunity: {
            description:
              'Give Claude your target keyword, audience persona, and 3-4 key points to cover. It generates a structured outline with H2/H3 headers, then drafts each section. You edit for brand voice and add proprietary insights. Cuts first-draft time by 70%.',
            time_with_ai: '45 min',
            time_saved: 'Save ~75 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Social media content scheduling',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write and schedule 8-10 social posts for the week across LinkedIn, Instagram, and X. Create copy variations, select images, and set publish times.',
          ai_opportunity: {
            description:
              'Feed AI your content calendar themes and brand voice guidelines. It generates platform-specific copy variations — LinkedIn professional tone, Instagram casual with hashtags, X concise with hooks — plus suggests optimal posting times based on your audience timezone.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Buffer',
              url: 'https://buffer.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Respond to comments & DMs',
          start: '16:00',
          end: '16:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Reply to social media comments, answer DMs with product questions, and engage with industry conversations to build brand presence.',
          ai_opportunity: {
            description:
              'Paste a batch of comments/DMs into Claude with your brand voice guide and ask for suggested replies. Review and personalize each one before sending. AI handles the initial drafting so you focus on genuine engagement.',
            time_with_ai: '15 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Email campaign A/B test analysis',
          start: '09:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review open rates, click-through rates, and conversion data from last week\'s email A/B test. Determine winning variant and document learnings.',
          ai_opportunity: {
            description:
              'Export A/B test results into Claude and ask it to calculate statistical significance, identify which segments responded best to each variant, and write a test summary with recommendations for the next campaign.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client campaign strategy meeting',
          start: '10:30',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present Q3 campaign results to client, discuss Q4 strategy, review budget allocation across channels, and align on KPIs.',
          ai_opportunity: {
            description:
              'Before the meeting, paste campaign data into AI and ask it to generate a slide-ready executive summary with key metrics, trend arrows, and strategic recommendations. AI can also draft talking points for budget reallocation conversations.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Design ad creative briefs',
          start: '13:00',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write creative briefs for 3 upcoming ad campaigns specifying audience, messaging, visual direction, CTAs, and deliverable specs for the design team.',
          ai_opportunity: {
            description:
              'Provide AI with your campaign objective, target audience, and brand guidelines. It generates structured creative briefs with messaging hierarchy, copy options for headlines/body/CTAs, and format specifications. You refine the strategic direction.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Google Ads campaign optimization',
          start: '15:00',
          end: '16:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review search term reports, adjust bids, pause underperforming keywords, test new ad copy variations, and update negative keyword lists.',
          ai_opportunity: {
            description:
              'Export your search terms report and ask AI to categorize terms by intent (informational vs. transactional), flag irrelevant terms for the negative list, and suggest bid adjustments based on conversion rate and cost-per-acquisition trends.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Content calendar planning',
          start: '09:00',
          end: '10:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Map out next month\'s content across blog, social, email, and paid channels. Align with product launches, holidays, and industry events.',
          ai_opportunity: {
            description:
              'Give AI your upcoming product launches, seasonal themes, and audience personas. It generates a month-long content calendar with topic ideas, suggested formats (carousel, video, long-form), and channel assignments with publishing dates.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write email newsletter',
          start: '11:00',
          end: '12:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft weekly newsletter including product updates, curated industry links, and one featured story. Write subject line variations for A/B testing.',
          ai_opportunity: {
            description:
              'Paste your key points and links into Claude and ask it to draft the newsletter in your brand voice with an engaging intro, scannable sections, and 5 subject line variations ranked by predicted open rate. You edit for accuracy and personal touches.',
            time_with_ai: '25 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Competitive analysis deep-dive',
          start: '13:30',
          end: '15:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Audit top 3 competitors\' recent campaigns, messaging changes, new product launches, and social engagement trends.',
          ai_opportunity: {
            description:
              'Use AI to scrape and summarize competitor blog posts, social content themes, and ad copy patterns. Feed in screenshots of their latest campaigns and ask for a SWOT analysis comparing their positioning to yours.',
            time_with_ai: '30 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Perplexity',
              url: 'https://perplexity.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Update marketing dashboard',
          start: '15:30',
          end: '16:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Pull weekly metrics into the team dashboard: MQLs, pipeline influenced, CAC, content performance, and channel ROI.',
          ai_opportunity: {
            description:
              'Export raw data from your CRM and ad platforms. AI can calculate derived metrics (CAC, LTV, ROAS), generate week-over-week comparisons, and write the executive summary paragraph that goes at the top of your dashboard report.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'SEO audit & keyword research',
          start: '09:00',
          end: '10:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Check ranking changes for target keywords, identify new keyword opportunities from Search Console, and audit top pages for technical SEO issues.',
          ai_opportunity: {
            description:
              'Export Search Console queries and landing page data. Ask AI to cluster keywords by topic, identify content gaps where you have impressions but low CTR, and prioritize new content opportunities by search volume and competition level.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Landing page copy rewrite',
          start: '11:00',
          end: '12:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Rewrite underperforming product landing page. Test new headline, value props, social proof placement, and CTA copy.',
          ai_opportunity: {
            description:
              'Share the current landing page URL with AI along with conversion data. Ask for 3 headline variations using different persuasion frameworks (PAS, AIDA, benefit-led), rewritten value props, and optimized CTA copy. AI can also suggest social proof placement.',
            time_with_ai: '30 min',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Cross-functional sync with product team',
          start: '14:00',
          end: '14:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Align with product on upcoming feature launches, discuss positioning, gather technical details for marketing materials, and review beta feedback.',
          ai_opportunity: {
            description:
              'After the meeting, paste your notes into AI and ask it to extract key messaging points, draft a feature announcement outline, and generate FAQs based on the technical details discussed.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan influencer outreach campaign',
          start: '15:00',
          end: '16:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Identify potential micro-influencers in the niche, draft outreach templates, define campaign terms and deliverables.',
          ai_opportunity: {
            description:
              'Describe your target audience and product category to AI. It can suggest influencer search criteria, draft personalized outreach email templates that reference the influencer\'s content, and create a tracking spreadsheet template for campaign management.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Weekly performance report',
          start: '09:00',
          end: '10:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Compile all channel metrics into the weekly report: paid media ROAS, organic traffic, email performance, social engagement, and pipeline attribution.',
          ai_opportunity: {
            description:
              'Dump all your channel data into Claude and ask for a formatted weekly report with executive summary, channel-by-channel breakdown, wins/losses, and recommended actions for next week. It handles the narrative writing while you verify the numbers.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Marketing budget reconciliation',
          start: '11:00',
          end: '12:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Track actual spend vs. planned budget across all channels. Flag any overages, reallocate underperforming channel budgets, and update forecast.',
          ai_opportunity: {
            description:
              'Paste your planned vs. actual budget spreadsheet into AI. Ask it to calculate variance percentages, flag channels over budget, and recommend reallocation based on this week\'s ROAS data. It can generate a budget update memo for leadership.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write next week\'s ad copy variations',
          start: '13:00',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft 10-15 headline and description variations for Google Ads and Meta campaigns launching Monday. Include RSA combinations.',
          ai_opportunity: {
            description:
              'Give AI your product value props, target keywords, and character limits for each ad format. It generates 15+ headline variations and 8+ descriptions, organized by theme (benefit, urgency, social proof, question). You curate the strongest combinations.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Team retrospective & planning',
          start: '15:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Review what worked and what didn\'t this week. Plan priorities and ownership for next week\'s campaigns and deliverables.',
          ai_opportunity: {
            description:
              'Have AI generate a structured retro template from your team\'s Slack messages and project board updates. After the meeting, paste notes to auto-generate next week\'s task assignments with deadlines.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '44 hrs',
      total_with_ai: '28 hrs',
      time_saved: '16 hrs',
    },
    quick_wins: [
      {
        title: 'Draft next week\'s social posts in 10 minutes',
        description:
          'Open Claude, paste your content themes for next week, and ask for 10 platform-specific social posts with hashtags. Copy the best ones into your scheduling tool.',
        time_to_implement: '10 min',
        prompt:
          'I\'m a [industry] marketer. Next week\'s content themes are: [theme 1], [theme 2], [theme 3]. Create 10 social media posts — 4 for LinkedIn, 3 for Instagram, 3 for Twitter/X. Each should have: the post text, 3-5 relevant hashtags, and a suggested image concept. Tone: [professional/casual/playful].',
      },
      {
        title: 'Generate 15 subject line variations for your next email',
        description:
          'Paste your email topic into Claude and ask for 15 subject line variations using different persuasion frameworks. Pick 2 for A/B testing.',
        time_to_implement: '5 min',
        prompt:
          'I\'m sending a marketing email about [topic/offer] to [audience description]. Generate 15 subject line variations using different frameworks: curiosity, urgency, benefit-driven, question-based, and personalized. Keep each under 50 characters. Mark your top 3 picks for A/B testing.',
      },
      {
        title: 'Summarize your Google Analytics for leadership',
        description:
          'Export last week\'s GA4 data, paste it into Claude, and ask for a 3-paragraph executive summary highlighting wins, concerns, and recommendations. Send it as your weekly update.',
        time_to_implement: '15 min',
        prompt:
          'I\'m pasting last week\'s Google Analytics data for [website/property name]. Please: 1) Summarize traffic, conversions, and engagement in a 3-paragraph executive summary 2) Highlight the top 3 wins and top 3 concerns with specific numbers 3) Compare key metrics to the prior week and flag significant changes 4) End with 2-3 actionable recommendations for next week. Keep the tone [concise and data-driven / conversational] for a leadership audience.',
      },
    ],
  },

  'real-estate-agent': {
    schedule: {
      monday: [
        {
          title: 'Morning email & lead triage',
          start: '08:00',
          end: '09:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Sort through weekend inquiry emails, Zillow/Realtor.com leads, and voicemails. Prioritize hot leads, respond to showing requests, and schedule follow-ups.',
          ai_opportunity: {
            description:
              'Use AI to draft personalized responses to each lead based on the property they inquired about, their stated preferences, and your available inventory. AI can also score leads by likelihood to convert based on inquiry details.',
            time_with_ai: '20 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write listing description for 742 Oak St',
          start: '09:30',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write compelling MLS listing description highlighting key features, neighborhood amenities, recent upgrades, and lifestyle appeal for a 3BR/2BA colonial.',
          ai_opportunity: {
            description:
              'Feed AI the property specs (beds, baths, sqft, lot size, year built), your showing notes about standout features, recent comparable sales, and neighborhood highlights. It generates a polished listing description with emotional hooks, SEO-friendly terms, and proper MLS formatting.',
            time_with_ai: '15 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'CMA for new listing appointment',
          start: '11:30',
          end: '13:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull comparable sales from MLS, adjust for condition/features/location, and build a Comparative Market Analysis presentation for tomorrow\'s listing appointment.',
          ai_opportunity: {
            description:
              'Export comp data from MLS and paste into Claude. Ask it to calculate adjusted values for each comp (accounting for condition, upgrades, lot size differences), suggest an optimal list price range, and draft the narrative explaining your pricing strategy to the seller.',
            time_with_ai: '25 min',
            time_saved: 'Save ~50 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Property showings (3 homes)',
          start: '14:00',
          end: '17:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Show three properties to buyer clients: a downtown condo, a suburban ranch, and a fixer-upper colonial. Provide market context and answer questions at each property.',
          ai_opportunity: {
            description:
              'Before showings, ask AI to generate a one-page property brief for each home — neighborhood walkability score, school ratings, recent price trends for the street, and 3 conversation starters based on the client\'s stated preferences.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~30 min of research',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Social media content creation',
          start: '08:30',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Create "Just Listed" posts, market update carousels, neighborhood spotlight content, and video scripts for Instagram Reels and TikTok.',
          ai_opportunity: {
            description:
              'Give AI your new listing photos and details, plus your target audience (first-time buyers, downsizers, investors). It generates platform-specific captions, hashtag sets, carousel text, and 30-second video scripts with hooks and CTAs.',
            time_with_ai: '25 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Listing appointment presentation',
          start: '10:30',
          end: '12:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present CMA to potential sellers, walk through marketing plan, discuss pricing strategy, staging recommendations, and timeline expectations.',
          ai_opportunity: {
            description:
              'Use AI to rehearse objection handling — input common seller pushbacks ("Zillow says it\'s worth more," "other agent promised higher price") and get data-backed response scripts. AI can also generate a personalized marketing plan document for the seller.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Contract review & negotiation prep',
          start: '13:00',
          end: '14:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review incoming offer on 15 Maple Drive. Analyze terms, contingencies, financing strength, and prepare counter-offer strategy for sellers.',
          ai_opportunity: {
            description:
              'Paste offer terms into AI and ask it to flag unusual contingencies, compare the financing terms to market standards, calculate seller net proceeds at various counter-offer prices, and draft talking points for presenting the counter to the buyer\'s agent.',
            time_with_ai: '20 min',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client follow-up calls',
          start: '15:00',
          end: '16:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Call past showing clients for feedback, touch base with pipeline buyers about new listings, and follow up with sellers on marketing progress.',
          ai_opportunity: {
            description:
              'Before calling, ask AI to draft a personalized talking points sheet for each client based on their search criteria, recent activity, and new listings that match. After calls, dictate notes and have AI update your CRM entries.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'MLS search & buyer match alerts',
          start: '08:00',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review new listings that hit MLS overnight, match against active buyer criteria, and send curated property alerts with personal notes.',
          ai_opportunity: {
            description:
              'Export new listings and your buyer criteria spreadsheet. AI matches properties to buyers based on weighted preferences (location, price, features) and drafts personalized email alerts explaining why each property is a good fit for that specific buyer.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Open house marketing prep',
          start: '09:30',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Design open house flyers, write Facebook event descriptions, create neighborhood guide handouts, and order signage for Sunday\'s open house.',
          ai_opportunity: {
            description:
              'Give AI the property details and open house date/time. It generates flyer copy, Facebook event description, a neighborhood FAQ sheet (schools, commute times, restaurants), and social media countdown posts. Feed into Canva templates for finished materials.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Property showings (4 homes)',
          start: '12:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Back-to-back buyer showings across town. Provide market context, discuss pros and cons of each property, and gauge buyer interest levels.',
          ai_opportunity: {
            description:
              'Use AI to generate a comparison matrix of the 4 properties your buyer is seeing — side-by-side on price per sqft, school ratings, tax history, days on market, and estimated monthly payment. Print it as a handout for your buyer to reference during showings.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Transaction coordination check-in',
          start: '16:30',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review pending transactions: track inspection deadlines, appraisal scheduling, title work progress, and mortgage contingency dates across 4 active deals.',
          ai_opportunity: {
            description:
              'Input your deal timelines and key dates into AI. It generates a dashboard showing which deadlines are approaching, what action items are needed, and draft reminder emails for each party (lender, title company, other agent, client).',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Market stats newsletter for sphere',
          start: '08:30',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write monthly market update email for your sphere of influence: median prices, inventory levels, days on market, interest rate trends, and neighborhood spotlights.',
          ai_opportunity: {
            description:
              'Paste MLS market stats and mortgage rate data into Claude. Ask it to write a conversational market update newsletter that translates numbers into buyer/seller implications, includes a neighborhood spotlight, and ends with a soft call-to-action.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Inspection negotiation',
          start: '10:30',
          end: '12:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review home inspection report for buyer\'s property. Identify critical items vs. cosmetic issues, research repair costs, and draft repair request.',
          ai_opportunity: {
            description:
              'Upload the inspection report PDF to Claude. Ask it to categorize findings by severity (safety/structural/cosmetic), estimate repair costs for the critical items, and draft a repair request letter that\'s firm but professional.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Staging consultation & photos coordination',
          start: '13:00',
          end: '14:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Walk through a new listing with stager, discuss furniture placement and decor. Coordinate professional photography and drone shots schedule.',
          ai_opportunity: {
            description:
              'Before the walk-through, upload current photos to AI and ask for room-by-room staging suggestions based on the target buyer demographic. AI can generate a staging checklist and recommend which rooms need the most attention for photos.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'CRM database maintenance',
          start: '15:00',
          end: '16:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Update client records, tag new contacts by category (buyer/seller/investor/sphere), schedule drip campaigns, and log recent interactions.',
          ai_opportunity: {
            description:
              'Export your contacts and ask AI to identify records missing key fields, suggest contact tags based on interaction history, and draft personalized drip email sequences for each buyer/seller segment.',
            time_with_ai: '20 min',
            time_saved: 'Save ~30 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Price reduction analysis',
          start: '08:30',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review listings that have been on market 21+ days. Analyze showing feedback, online views, and comparable activity to recommend price adjustments to sellers.',
          ai_opportunity: {
            description:
              'Compile showing feedback comments, Zillow view counts, and recent comparable sales. Ask AI to identify pricing disconnect patterns, suggest optimal reduction amounts, and draft a price reduction conversation script for your seller calls.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Offer writing for buyer client',
          start: '10:00',
          end: '11:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Research comparable sales, analyze days on market and seller motivation, draft competitive offer with strategic terms for a property your buyer wants.',
          ai_opportunity: {
            description:
              'Input the listing details, comparable sales, and your buyer\'s budget constraints. AI can model different offer scenarios (price vs. terms trade-offs), estimate probability of acceptance, and draft an offer cover letter that appeals to the seller\'s situation.',
            time_with_ai: '20 min',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Weekly pipeline review & planning',
          start: '12:00',
          end: '13:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review all active deals, upcoming appointments, and lead pipeline. Set priorities and goals for next week.',
          ai_opportunity: {
            description:
              'Paste your deal pipeline with key dates and stages. AI generates a priority-ranked action list for next week, flags deals at risk of falling through, and suggests which leads to prioritize based on engagement signals.',
            time_with_ai: '15 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Expense tracking & commission calc',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Log marketing expenses, gas mileage for showings, staging costs, and calculate pending commission income from deals under contract.',
          ai_opportunity: {
            description:
              'Photograph receipts and feed into AI for automatic categorization (marketing, transportation, client gifts, professional development). AI calculates net commission after splits and expenses for each pending deal.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '46 hrs',
      total_with_ai: '30 hrs',
      time_saved: '16 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a listing description in 2 minutes',
        description:
          'Open Claude, paste your property\'s MLS data sheet (beds, baths, sqft, features), and ask for a compelling listing description. Edit for accuracy and personal flair, then paste into MLS.',
        time_to_implement: '5 min',
        prompt:
          'Write a compelling MLS listing description for this property: [beds] bed / [baths] bath, [sqft] sq ft, built [year]. Features: [list key features]. Neighborhood: [area name]. Style should be warm and inviting, highlight lifestyle benefits, and be under 250 words. Include a punchy opening line.',
      },
      {
        title: 'Draft personalized follow-up emails for today\'s leads',
        description:
          'Paste your lead inquiry details into Claude and ask for personalized response emails referencing the specific property they asked about, with 2-3 similar alternatives to suggest.',
        time_to_implement: '10 min',
        prompt:
          'I\'m a real estate agent following up with today\'s leads. For each lead below, draft a personalized email that: 1) References the specific property they inquired about by address 2) Highlights 2-3 features that match their stated needs 3) Suggests 2 similar properties as alternatives 4) Includes a clear call-to-action to schedule a showing. Tone: friendly, professional, not pushy.\n\nLead 1: [name], inquired about [property address], looking for [their requirements]\nLead 2: [name], inquired about [property address], looking for [their requirements]',
      },
      {
        title: 'Create a property comparison sheet for your next showing',
        description:
          'List the properties your buyer is seeing today with their specs. Ask Claude to generate a side-by-side comparison including price/sqft, school ratings, commute times, and estimated monthly payments.',
        time_to_implement: '5 min',
        prompt:
          'Create a side-by-side property comparison table for my buyer who is touring these homes today. For each property, include: price, beds/baths, sqft, price per sqft, year built, lot size, estimated monthly payment (assume [X]% down, [Y]% rate), and any standout pros/cons. Highlight the best value.\n\nProperty 1: [address, price, beds/baths, sqft, key features]\nProperty 2: [address, price, beds/baths, sqft, key features]\nProperty 3: [address, price, beds/baths, sqft, key features]',
      },
    ],
  },

  'public-equities-investor': {
    schedule: {
      monday: [
        {
          title: 'Pre-market research & overnight news',
          start: '07:00',
          end: '08:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review overnight futures, Asian/European market moves, pre-market earnings releases, and breaking news that could affect positions.',
          ai_opportunity: {
            description:
              'Feed AI the overnight headlines and your current portfolio holdings. Ask it to flag which of your positions are likely impacted, summarize the key data points from pre-market earnings releases, and rate the sentiment shift for your top 10 holdings.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Portfolio risk check & position sizing',
          start: '08:30',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review portfolio concentration, sector exposure, beta, and position sizes relative to conviction levels. Flag any positions that have grown beyond target allocation.',
          ai_opportunity: {
            description:
              'Export your holdings with cost basis, current value, and sector tags. AI calculates concentration risk, correlation between positions, and suggests rebalancing trades to bring allocations back to target weights while minimizing tax impact.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Market open — monitor & execute trades',
          start: '09:30',
          end: '11:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Watch market open action, execute planned trades, adjust limit orders based on opening prices and volume patterns.',
          ai_opportunity: {
            description:
              'Use AI to pre-draft order tickets with specific limit prices based on your technical levels and position sizing rules. AI can also monitor real-time news feeds during open and alert you to material events affecting your holdings.',
            time_with_ai: '1 hr (monitoring stays)',
            time_saved: 'Save ~20 min on order prep',
            difficulty: 'moderate',
            tool: {
              name: 'Koyfin',
              url: 'https://koyfin.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Deep dive: MSFT earnings analysis',
          start: '11:30',
          end: '13:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Analyze Microsoft\'s quarterly earnings report: revenue by segment, operating margins, Azure growth rate, guidance changes, and management commentary on AI capex.',
          ai_opportunity: {
            description:
              'Upload the earnings press release and call transcript to Claude. Ask it to extract key metrics by segment, compare to consensus estimates, identify management tone shifts on key topics (AI monetization, cloud margins), and flag any accounting changes or one-time items.',
            time_with_ai: '30 min',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Investment thesis documentation',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write up updated investment thesis for a current holding after earnings. Document key assumptions, bear case risks, and price target methodology.',
          ai_opportunity: {
            description:
              'Provide AI with your notes on the company, the earnings data, and your valuation model inputs. It drafts a structured investment memo with bull/base/bear scenarios, key metrics to monitor, and a clear thesis statement. You add your proprietary insights.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Morning macro data review',
          start: '07:00',
          end: '08:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review overnight economic data releases (CPI, PMI, jobs data), Fed commentary, and bond yield movements for macro regime signals.',
          ai_opportunity: {
            description:
              'Ask AI to summarize this morning\'s economic releases vs. consensus expectations, explain the bond market\'s reaction, and assess what the data means for your sector allocations (rate-sensitive vs. cyclical vs. defensive).',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Perplexity',
              url: 'https://perplexity.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Sector screening & idea generation',
          start: '08:30',
          end: '10:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Run screens for stocks meeting your criteria: margin expansion, revenue acceleration, insider buying. Research potential new positions.',
          ai_opportunity: {
            description:
              'Describe your investment criteria to AI (e.g., "mid-cap tech, >20% revenue growth, improving margins, <30x forward PE"). It can help interpret screener results, cross-reference with recent analyst upgrades, and draft preliminary research summaries for the most promising candidates.',
            time_with_ai: '45 min',
            time_saved: 'Save ~75 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Earnings call review — AAPL',
          start: '11:00',
          end: '12:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Listen to/read Apple earnings call transcript. Focus on Services growth, iPhone unit trends, China revenue, and capital return program updates.',
          ai_opportunity: {
            description:
              'Upload the full call transcript to Claude. Ask it to extract: (1) key metrics vs. expectations by segment, (2) management tone on specific topics (China, AI features, services pricing), (3) any new disclosures or methodology changes, (4) analyst questions that revealed concerns.',
            time_with_ai: '20 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Portfolio attribution analysis',
          start: '14:00',
          end: '15:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Calculate month-to-date returns by position, sector, and factor exposure. Identify which positions are driving P&L and whether returns match your intended risk profile.',
          ai_opportunity: {
            description:
              'Export your daily P&L and position data. AI calculates attribution by position, sector, and factor (value/growth/momentum), identifies correlation clusters in your portfolio, and generates a monthly attribution report with visualizable data.',
            time_with_ai: '25 min',
            time_saved: 'Save ~50 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Industry research: AI infrastructure spend',
          start: '07:30',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Read sell-side research notes, trade publications, and company filings to build a view on AI capex trends and which companies benefit.',
          ai_opportunity: {
            description:
              'Upload multiple research PDFs and ask AI to synthesize the key arguments, identify where analysts disagree, extract capex estimates by company, and build a summary table comparing bull vs. bear cases for AI infrastructure spend.',
            time_with_ai: '40 min',
            time_saved: 'Save ~80 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Investment committee meeting',
          start: '10:00',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present new ideas and position updates to the team. Discuss risk management, sector allocation shifts, and upcoming catalysts across the portfolio.',
          ai_opportunity: {
            description:
              'Use AI to prepare a concise one-pager per idea: thesis summary, key metrics, risk/reward skew, and upcoming catalysts. After the meeting, AI can transcribe notes and extract action items with assigned owners and deadlines.',
            time_with_ai: '20 min prep',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Management call — mid-cap SaaS company',
          start: '13:00',
          end: '14:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Call with IR team of a company you\'re researching. Ask about customer retention trends, sales pipeline, competitive positioning, and path to profitability.',
          ai_opportunity: {
            description:
              'Before the call, ask AI to generate a question list based on the company\'s recent filings, earnings commentary, and industry trends. AI can identify gaps in the disclosed data that your questions should address. After the call, draft notes and updated thesis.',
            time_with_ai: '15 min prep + 10 min follow-up',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Valuation model update',
          start: '14:30',
          end: '16:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Update DCF and comparable multiples models for 3 holdings based on new earnings data. Recalculate fair value estimates and price targets.',
          ai_opportunity: {
            description:
              'Export your model assumptions and ask AI to sense-check them: "Is 18% revenue growth for this company reasonable given the industry is growing at 12%?" AI can also calculate scenario-based fair values and identify which assumptions your valuation is most sensitive to.',
            time_with_ai: '45 min',
            time_saved: 'Save ~75 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'SEC filing review — 13F analysis',
          start: '07:30',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review quarterly 13F filings from top investors to track position changes, new buys, and complete exits in your coverage universe.',
          ai_opportunity: {
            description:
              'Upload 13F data for 5-10 funds you follow. AI can diff their positions quarter-over-quarter, identify crowded trades (stocks many funds are buying), and flag positions where top investors disagree (one buying, another selling the same stock).',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Options strategy analysis',
          start: '09:30',
          end: '10:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Evaluate hedging options for concentrated positions. Compare put spreads, collars, and covered call strategies at various strikes and expirations.',
          ai_opportunity: {
            description:
              'Describe your position and risk tolerance. AI can calculate payoff profiles for different options strategies, compare premium costs, and suggest optimal structures based on implied volatility levels and upcoming catalysts.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Peer company comparison research',
          start: '11:00',
          end: '13:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Build a peer comparison table for a new idea: revenue growth, margins, valuation multiples, balance sheet strength, and market share across 8 competitors.',
          ai_opportunity: {
            description:
              'Give AI the list of peer companies. It can pull recent financials from your data sources, build a standardized comparison table, and highlight outliers (e.g., "Company X trades at 15x while the peer median is 25x — here\'s why that might be justified or a mispricing").',
            time_with_ai: '30 min',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write investor letter draft',
          start: '14:00',
          end: '16:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft quarterly investor letter covering portfolio performance, key position updates, market outlook, and new investment themes.',
          ai_opportunity: {
            description:
              'Provide AI with your portfolio returns data, position commentary notes, and market observations. It drafts a polished investor letter with proper formatting, performance attribution, and clear thesis summaries. You add your personal market perspective and conviction-level commentary.',
            time_with_ai: '40 min',
            time_saved: 'Save ~80 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Weekly portfolio review',
          start: '07:30',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Calculate weekly P&L, review position-level returns, assess which theses are playing out vs. not, and document lessons learned.',
          ai_opportunity: {
            description:
              'Export weekly trade log and P&L data. AI generates a structured weekly review: top/bottom performers with reasons, thesis tracking (on-track vs. challenged), and a pattern analysis of your recent winners and losers to identify any process improvements.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Next week\'s earnings calendar prep',
          start: '09:30',
          end: '11:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review which portfolio companies and watchlist stocks report next week. Set up models, prep estimates, and identify key metrics to watch for each.',
          ai_opportunity: {
            description:
              'Give AI your portfolio + watchlist. It pulls the earnings calendar, compiles consensus estimates for each reporting company, and generates a prep sheet for each: key metrics to watch, potential catalysts, historical earnings reaction patterns, and implied move from options.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Reading & idea pipeline',
          start: '11:30',
          end: '13:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Read long-form research, Substack newsletters, academic papers, and conference presentations. Add promising ideas to the research pipeline with initial notes.',
          ai_opportunity: {
            description:
              'Upload research pieces and ask AI to generate a 3-paragraph summary of each with the key data points, the author\'s core argument, and how it relates to your current portfolio or watchlist. Saves time triaging which pieces deserve deeper reading.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'End-of-week admin & compliance',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'File trade confirmations, update compliance records, log personal trading disclosures, and reconcile brokerage statements.',
          ai_opportunity: {
            description:
              'AI can automate the reconciliation process — compare your internal trade log against brokerage statements, flag any discrepancies, and generate the formatted compliance reports required by your firm\'s policies.',
            time_with_ai: '20 min',
            time_saved: 'Save ~30 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '50 hrs',
      total_with_ai: '32 hrs',
      time_saved: '18 hrs',
    },
    quick_wins: [
      {
        title: 'Summarize an earnings transcript in 5 minutes',
        description:
          'Upload a quarterly earnings call transcript (available free on company IR sites) to Claude. Ask for key metrics vs. consensus, management tone on 3 topics you care about, and the most insightful analyst questions. Replaces 90 minutes of reading.',
        time_to_implement: '5 min',
        prompt:
          'I\'m pasting the Q[X] [year] earnings call transcript for [company ticker]. Please: 1) List key metrics vs. consensus estimates 2) Summarize management\'s tone and forward guidance on [topics] 3) Highlight the 3 most insightful analyst questions and management responses 4) Flag any red flags or notable changes in language from prior quarters.',
      },
      {
        title: 'Build a peer comparison table instantly',
        description:
          'List 5-8 peer companies and the metrics you want to compare (revenue growth, margins, P/E, EV/EBITDA). Paste recent data from any source and ask Claude to build a formatted comparison table with the outliers highlighted.',
        time_to_implement: '10 min',
        prompt:
          'Build a peer comparison table for these [X] companies in the [industry/sector] space: [company 1], [company 2], [company 3], etc. Compare on these metrics: revenue growth (YoY), gross margin, operating margin, P/E ratio, EV/EBITDA, and net debt/EBITDA. Highlight the best and worst in each column. Add a row for the peer median. I\'m pasting the most recent data below:\n\n[paste financial data here]',
      },
      {
        title: 'Generate a pre-market briefing',
        description:
          'Every morning, paste the major overnight headlines into Claude along with your top 10 holdings. Ask which positions could be affected and how. Takes 3 minutes, gives you a head start before the market opens.',
        time_to_implement: '3 min',
        prompt:
          'Here are today\'s major overnight headlines and pre-market movers. My current top holdings are: [ticker 1], [ticker 2], [ticker 3], etc. Please: 1) Flag which of my holdings could be directly or indirectly affected by these headlines and explain how 2) Note any sector-wide moves I should watch 3) Highlight any earnings or economic data releases today that matter for my portfolio 4) Give me a 1-paragraph overall market sentiment summary.\n\nHeadlines:\n[paste headlines here]',
      },
      {
        title: 'Stress-test your investment thesis',
        description:
          'Write out your bull case for any holding and ask Claude to argue the bear case with specific data points and risks you might be overlooking. Great for avoiding confirmation bias.',
        time_to_implement: '10 min',
        prompt:
          'I hold [company ticker] and here is my bull case:\n\n[paste your investment thesis]\n\nPlease argue the bear case as aggressively as possible. Specifically: 1) Identify the 3-5 biggest risks I may be underweighting 2) Point out any assumptions in my thesis that could break 3) Cite specific financial metrics or trends that contradict my view 4) Suggest what catalysts could invalidate the thesis entirely. Be direct — I want to stress-test this, not get reassurance.',
      },
    ],
  },

  'elementary-school-teacher': {
    schedule: {
      monday: [
        {
          title: 'Review lesson plans & prep materials',
          start: '07:00',
          end: '07:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Arrive early to review the week\'s lesson plans, pull copies from the printer, set up math manipulatives, and cue up the morning slide deck on the SMART board.',
          ai_opportunity: {
            description:
              'Paste your state standards and the week\'s learning objectives into Claude. Ask it to generate a pacing guide, suggest differentiation scaffolds for your three reading groups, and create a printable materials checklist so nothing gets missed.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Morning meeting & literacy block',
          start: '08:00',
          end: '10:15',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Run morning circle with calendar math and sharing time, then transition into the 90-minute literacy block with guided reading rotations, independent reading, and phonics stations.',
          ai_opportunity: {
            description:
              'Use AI to generate leveled reading comprehension questions for each guided reading group, create word sort activities for phonics stations, and draft discussion prompts tied to the read-aloud book. Saves prep time while keeping stations rigorous.',
            time_with_ai: '10 min prep the night before',
            time_saved: 'Save ~40 min of prep',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Math lesson — multi-digit addition',
          start: '10:30',
          end: '11:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach mini-lesson on regrouping with base-ten blocks, then release students to practice problems in pairs. Pull a small group of struggling learners for reteach.',
          ai_opportunity: {
            description:
              'Ask Claude to generate 3 tiers of practice problems (approaching, on-level, advanced) aligned to the lesson objective, plus a quick exit ticket with answer key. It can also draft a reteach script using a different strategy like number lines for the small group.',
            time_with_ai: '10 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Grade reading responses & update gradebook',
          start: '12:30',
          end: '13:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'During planning period, grade Friday\'s reading response journals using the district rubric. Enter scores into the online gradebook and flag students who scored below proficient.',
          ai_opportunity: {
            description:
              'Type or photograph student responses and ask AI to score them against your rubric criteria, noting specific evidence for each score. You verify and adjust. AI can also draft individualized feedback comments that reference the student\'s specific work.',
            time_with_ai: '25 min',
            time_saved: 'Save ~35 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write parent email about field trip',
          start: '14:30',
          end: '15:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Draft and send the weekly parent newsletter covering upcoming field trip logistics, permission slip deadline, volunteer needs, and what students learned this week.',
          ai_opportunity: {
            description:
              'Give Claude bullet points about the field trip details, permission slip deadline, and this week\'s learning highlights. It drafts a warm, professional parent email with clear action items and a friendly tone. You personalize and send in minutes.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Prep science experiment materials',
          start: '07:00',
          end: '07:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Set up 6 lab stations for the plant life cycle experiment — soil cups, seeds, measuring tools, observation journals, and the anchor chart for the scientific method steps.',
          ai_opportunity: {
            description:
              'Ask AI to generate a step-by-step student procedure handout with diagrams, prediction questions, and an observation recording sheet — all formatted for your grade level\'s reading ability. Also get a list of common misconceptions to address proactively.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Writing workshop — narrative drafting',
          start: '08:30',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Model a personal narrative opening using the "small moment" strategy, then conference individually with 5-6 students while the rest draft independently.',
          ai_opportunity: {
            description:
              'Use AI to generate 3 example "small moment" openings at your grade level as mentor texts. During conferences, quickly describe a student\'s draft and ask AI for targeted next-step feedback prompts you can use in the 1:1 conversation.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'IEP meeting with support team',
          start: '12:30',
          end: '13:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend IEP meeting for a student with the special education teacher, school psychologist, and parents. Review progress toward goals, discuss accommodations, and update the plan.',
          ai_opportunity: {
            description:
              'Before the meeting, paste the student\'s current IEP goals and your classroom data (assessment scores, behavior logs, work samples) into Claude. Ask it to draft a progress summary organized by goal area with specific data points and recommended next steps.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Create differentiated math centers',
          start: '14:00',
          end: '15:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Design 4 math center activities at different levels for this week\'s skill: telling time. Create task cards, game boards, and a digital activity for the Chromebook station.',
          ai_opportunity: {
            description:
              'Tell Claude the skill (telling time to 5 minutes), your 3 ability levels, and how many students per group. It generates task card content, game rules, and even a simple interactive quiz you can paste into Google Forms for the Chromebook station.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Analyze benchmark assessment data',
          start: '07:00',
          end: '08:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Download the latest district reading benchmark results. Sort students by proficiency band, identify skill gaps by standard, and form flexible intervention groups.',
          ai_opportunity: {
            description:
              'Export benchmark data to a spreadsheet and ask Claude to identify which specific standards each student is missing, cluster students into flexible groups by shared skill gaps, and suggest targeted mini-lesson topics for each group.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Social studies — community helpers unit',
          start: '08:30',
          end: '09:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Lead an interactive lesson on community helpers with a guest speaker (firefighter parent). Students complete a graphic organizer comparing different community roles.',
          ai_opportunity: {
            description:
              'Ask AI to generate age-appropriate interview questions students can ask the guest speaker, create a graphic organizer template, and draft a follow-up writing prompt that connects the visit to the unit\'s essential question.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Grade level team meeting',
          start: '12:30',
          end: '13:15',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Meet with other 3rd-grade teachers to align pacing, share resources, discuss struggling students, and coordinate the upcoming reading night event.',
          ai_opportunity: {
            description:
              'After the meeting, paste your notes into Claude and ask it to generate a clean summary with action items, owners, and deadlines. It can also draft the reading night parent flyer from the details discussed.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Build end-of-unit assessment',
          start: '14:00',
          end: '15:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Create a 20-question math assessment covering the place value unit — mix of multiple choice, short answer, and one constructed response aligned to standards.',
          ai_opportunity: {
            description:
              'Give Claude the specific standards, DOK levels you need, and question type mix. It generates the full assessment with answer key, point values, and a scoring rubric for the constructed response. You review for accuracy and adjust difficulty.',
            time_with_ai: '15 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Parent conference preparation',
          start: '07:00',
          end: '07:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Pull together work samples, assessment data, and behavior notes for the 4 parent conferences scheduled after school today. Organize talking points for each family.',
          ai_opportunity: {
            description:
              'For each student, paste their grades, benchmark scores, and your behavior notes into Claude. Ask it to draft a conference talking-points sheet with strengths, areas for growth, specific examples, and suggested home support strategies.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Read-aloud & comprehension lesson',
          start: '08:30',
          end: '09:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Read Chapter 5 of the class novel aloud, pausing for think-alouds and turn-and-talk discussions. Students complete a character analysis chart.',
          ai_opportunity: {
            description:
              'Ask AI to generate stop-and-think questions at specific plot points in the chapter, create a character analysis graphic organizer, and draft a "text-to-self connection" exit ticket prompt tied to the chapter\'s theme.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'After-school parent conferences',
          start: '15:30',
          end: '17:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Hold 4 back-to-back 25-minute parent conferences. Share student progress, address concerns, collaboratively set goals, and document agreed-upon action steps.',
          ai_opportunity: {
            description:
              'After each conference, quickly dictate your notes into your phone and paste them into Claude. Ask it to generate a formatted follow-up email to each family summarizing what was discussed and the agreed-upon next steps.',
            time_with_ai: '10 min total',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Fun Friday stations & reward time',
          start: '08:00',
          end: '09:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Run choice-based learning stations — STEM building challenge, art project, board games, and free reading. Students earn station time through the week\'s behavior system.',
          ai_opportunity: {
            description:
              'Ask AI to brainstorm 5 STEM challenge ideas using only classroom supplies (paper, tape, straws, cups) that tie into your current science unit. It generates instruction cards with constraints, discussion questions, and a simple scoring rubric.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Enter weekly grades & progress notes',
          start: '12:30',
          end: '13:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Enter all week\'s assignment scores into the gradebook, update reading log counts, and write brief progress notes for students on intervention plans.',
          ai_opportunity: {
            description:
              'For students on intervention plans, paste their weekly data and ask Claude to draft a short progress monitoring note that references specific scores and trends. It saves time while ensuring documentation is thorough and consistent.',
            time_with_ai: '20 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan next week\'s lessons',
          start: '14:00',
          end: '15:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Map out next week\'s lesson plans across all subjects using the district pacing guide. Identify materials to copy, books to pull, and technology to reserve.',
          ai_opportunity: {
            description:
              'Give Claude your pacing guide standards for next week and this week\'s assessment results. Ask it to draft a full week of lesson outlines with objectives, activities, differentiation notes, and a materials list. You refine based on your students\' specific needs.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Send weekly parent recap email',
          start: '15:30',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Write and send the Friday family newsletter highlighting what was learned, upcoming dates, homework reminders, and a positive class shout-out.',
          ai_opportunity: {
            description:
              'Paste your bullet points about the week into Claude and ask for a warm, engaging parent newsletter with sections for learning highlights, upcoming dates, and a positive note. It maintains your voice while formatting everything cleanly.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '47 hrs',
      total_with_ai: '35 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Generate differentiated practice problems in 5 minutes',
        description:
          'Give Claude the math skill and your three student levels. It creates a set of tiered practice problems with answer keys — approaching, on-level, and advanced — ready to print. Replaces 45 minutes of searching Teachers Pay Teachers.',
        time_to_implement: '5 min',
        prompt:
          'I teach [grade level] and we\'re working on [specific math skill, e.g., multi-digit multiplication]. I have 3 groups: approaching (still building fluency with [prerequisite skill]), on-level, and advanced (ready for [extension skill]). Please create 8 practice problems for each level with an answer key. Format them so I can copy-paste into a worksheet.',
      },
      {
        title: 'Draft parent emails from bullet points',
        description:
          'Jot down 4-5 bullet points about what you need to communicate. Paste them into Claude and ask for a professional, warm parent email. Review, tweak the tone, and send. Takes 3 minutes instead of 20.',
        time_to_implement: '3 min',
        prompt:
          'I need to send a parent email about the following: [bullet 1], [bullet 2], [bullet 3]. Please draft a warm, professional email that is friendly but clear about action items. Include a greeting, the key information organized with clear formatting, and a positive closing. Keep it under 200 words.',
      },
      {
        title: 'Turn assessment data into intervention groups',
        description:
          'Export your latest benchmark or unit assessment results into a spreadsheet. Upload to Claude and ask it to cluster students by skill gaps and suggest targeted mini-lessons for each group.',
        time_to_implement: '10 min',
        prompt:
          'I\'m uploading my class [assessment name] results for [grade level] [subject]. Please: 1) Sort students into flexible skill-based groups by their weakest standard 2) Name each group by the skill they need 3) Suggest a 15-minute mini-lesson focus for each group 4) Flag any students who may need Tier 2 or Tier 3 intervention based on their scores.',
      },
      {
        title: 'Create a rubric for any assignment in 2 minutes',
        description:
          'Describe the assignment and grade level. AI generates a standards-aligned rubric with clear descriptors for each performance level. Print and use immediately.',
        time_to_implement: '2 min',
        prompt:
          'Create a 4-level rubric (Exceeding, Meeting, Approaching, Beginning) for a [grade level] [assignment type, e.g., narrative writing piece]. Align to [standard, e.g., CCSS W.3.3]. Each level should have specific, observable descriptors that a student or parent can understand. Include a row for each key trait: [trait 1, e.g., organization], [trait 2, e.g., details/evidence], [trait 3, e.g., conventions].',
      },
    ],
  },

  'college-economics-professor': {
    schedule: {
      monday: [
        {
          title: 'Prep Econ 201 lecture slides',
          start: '07:30',
          end: '09:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Update lecture slides for Intermediate Microeconomics on game theory and Nash equilibrium. Add current real-world examples, update problem sets, and rehearse timing for the 75-minute session.',
          ai_opportunity: {
            description:
              'Ask Claude to find 3 recent news examples illustrating Nash equilibrium (e.g., airline pricing, OPEC negotiations) and draft them as short case vignettes with discussion questions. It can also generate new practice problems with worked solutions at varying difficulty levels.',
            time_with_ai: '20 min',
            time_saved: 'Save ~50 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Econ 201 lecture — Game Theory',
          start: '09:30',
          end: '10:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Deliver lecture to 85 students covering dominant strategies, Nash equilibrium, and prisoner\'s dilemma applications. Includes live polling via iClicker and a small-group activity.',
          ai_opportunity: {
            description:
              'Use AI to generate iClicker poll questions that test common misconceptions about Nash equilibrium. After class, paste student poll results and ask AI to identify which concepts need reinforcement in the next session.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Office hours',
          start: '11:00',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Hold drop-in office hours for undergrads. Most questions today will be about the upcoming midterm — which topics to focus on, how to approach multi-part problems, and grade clarifications.',
          ai_opportunity: {
            description:
              'Before office hours, ask AI to generate a "Midterm Study Guide FAQ" based on your syllabus and past exam topics. Post it on Canvas so students arrive with focused questions instead of general anxiety. Reduces repetitive questions significantly.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min of repetitive answers',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Review & comment on grad student thesis draft',
          start: '14:00',
          end: '16:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Read Chapter 3 of a PhD advisee\'s dissertation on labor market monopsony. Provide detailed comments on methodology, flag econometric issues, and suggest additional robustness checks.',
          ai_opportunity: {
            description:
              'Upload the chapter to Claude and ask it to check the econometric specification for common pitfalls (endogeneity, selection bias, multicollinearity) and suggest robustness checks from recent labor economics literature. Use as a first-pass before your deep read.',
            time_with_ai: '15 min for AI pass, then 60 min deep read',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Research — literature review for working paper',
          start: '08:00',
          end: '10:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Search NBER, SSRN, and Google Scholar for recent papers on minimum wage effects and monopsony power. Read abstracts, download relevant papers, and update the literature review section of your working paper.',
          ai_opportunity: {
            description:
              'Give Claude your research question and ask it to suggest search terms, summarize abstracts of papers you\'ve found, and organize them into a literature map showing which papers agree, disagree, and what gaps remain. It can also draft transition paragraphs between clusters of citations.',
            time_with_ai: '45 min',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Econ 101 lecture — Supply & Demand',
          start: '11:00',
          end: '12:15',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Teach intro-level lecture on elasticity of demand to 180 students. Use real-time graphing, cold-calling, and a market simulation exercise.',
          ai_opportunity: {
            description:
              'Ask AI to generate a set of "real or fake headline" examples about price changes and demand responses that students vote on. Creates engagement while testing intuition about elasticity before the formal math.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Department committee meeting',
          start: '14:00',
          end: '15:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend the curriculum committee meeting to discuss proposed changes to the Econ major requirements, review course enrollment trends, and plan the spring seminar series.',
          ai_opportunity: {
            description:
              'After the meeting, paste your notes into Claude and ask it to draft meeting minutes with action items, deadlines, and responsible parties. Share via email to the committee for review.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Grade problem sets with TA',
          start: '16:00',
          end: '17:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review the TA\'s grading of Problem Set 4 for Econ 201. Spot-check a sample of 15 papers for grading consistency, discuss common errors, and approve grade release.',
          ai_opportunity: {
            description:
              'Have the TA photograph or type the 5 most common wrong answers. Ask AI to explain the likely reasoning error behind each one and draft a "Common Mistakes" announcement for Canvas that addresses each misconception without giving away future answers.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Write referee report for journal submission',
          start: '08:00',
          end: '10:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Read and evaluate a submitted paper for the American Economic Review on fiscal multipliers. Write a 3-page referee report assessing the contribution, methodology, and presentation.',
          ai_opportunity: {
            description:
              'Upload the paper to Claude and ask it to summarize the paper\'s main claims, identify potential econometric concerns, and compare the methodology to standard approaches in the fiscal multiplier literature. Use as a structured starting point for your report.',
            time_with_ai: '30 min for AI review, then 90 min writing',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'PhD seminar — student presentations',
          start: '11:00',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend the weekly PhD workshop where two students present their research-in-progress. Provide constructive feedback on identification strategy, data sources, and framing.',
          ai_opportunity: {
            description:
              'Ask presenters to share their slides 24 hours ahead. Upload to AI and ask for a list of clarifying questions about their identification strategy and potential confounders. Arrive better prepared to give substantive feedback.',
            time_with_ai: '10 min per paper',
            time_saved: 'Save ~20 min prep',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Research — run Stata regressions and analyze results',
          start: '14:00',
          end: '16:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Run updated regression specifications on your minimum wage dataset. Test alternative instrument validity, check robustness across subsamples, and format results tables.',
          ai_opportunity: {
            description:
              'Paste your Stata output into Claude and ask it to interpret coefficients, flag potential specification issues, suggest additional robustness checks, and format the results into a publication-ready LaTeX table with proper standard errors and significance stars.',
            time_with_ai: '30 min',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Econ 201 lecture — Oligopoly models',
          start: '09:30',
          end: '10:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Cover Cournot and Bertrand competition models. Walk through mathematical derivations, then apply to a real industry case study (wireless carriers).',
          ai_opportunity: {
            description:
              'Ask AI to generate a current industry case study with real market share data that maps cleanly onto Cournot competition. It can create a handout with the setup, guided derivation steps, and discussion questions that connect theory to the real data.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Meet with PhD advisees',
          start: '11:00',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Back-to-back 30-minute meetings with 3 PhD students. Discuss dissertation progress, review empirical results, troubleshoot coding issues, and set milestones for the semester.',
          ai_opportunity: {
            description:
              'Before each meeting, ask the student to share a brief progress update. Paste it into Claude with the student\'s timeline and ask it to generate targeted discussion questions and flag any timeline risks. After meetings, AI can draft follow-up emails with agreed milestones.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Draft conference paper abstract',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a 250-word abstract for ASSA submission deadline. Distill the working paper\'s contribution, methodology, and key findings into a compelling summary.',
          ai_opportunity: {
            description:
              'Paste your paper\'s introduction and results sections into Claude and ask for 3 draft abstracts at exactly 250 words, each emphasizing a different angle (policy implications, methodological contribution, empirical findings). Pick the best framing and refine.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Update course website and Canvas modules',
          start: '16:00',
          end: '17:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Upload next week\'s readings, post the new problem set, update the course schedule with any changes, and respond to student emails about assignment clarifications.',
          ai_opportunity: {
            description:
              'Paste the batch of student emails and ask AI to draft concise, helpful replies for each. For the problem set, AI can generate a hint sheet with leading questions (not answers) that guides struggling students toward the solution approach.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Research writing — working paper revision',
          start: '08:00',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Revise Section 4 (empirical results) of your working paper based on new regression outputs. Rewrite interpretation paragraphs, update tables, and strengthen the policy implications discussion.',
          ai_opportunity: {
            description:
              'Paste your old Section 4 alongside the new regression results and ask Claude to draft updated interpretation paragraphs that accurately describe the new coefficients, significance levels, and economic magnitudes. You verify the substance and refine the academic voice.',
            time_with_ai: '45 min',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Econ 101 lecture — Market Failures',
          start: '11:00',
          end: '12:15',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Cover externalities, public goods, and the Coase theorem. Use classroom experiments to demonstrate free-rider problems and discuss carbon tax policy.',
          ai_opportunity: {
            description:
              'Ask AI to design a simple 10-minute classroom public goods experiment (e.g., voluntary contribution game) with clear instructions, a tracking spreadsheet, and debrief questions that connect the result to theory.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write recommendation letter',
          start: '14:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft a letter of recommendation for a senior honors student applying to PhD programs. Highlight their research skills, class performance, and intellectual curiosity.',
          ai_opportunity: {
            description:
              'Give Claude the student\'s CV, their course grades with you, a description of their research contribution, and the target program. It drafts a strong, specific letter that you then personalize with anecdotes and your genuine assessment.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Respond to journal editor & co-author emails',
          start: '15:30',
          end: '16:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Reply to journal editor about revision timeline, coordinate with co-author at another university on shared Overleaf document, and respond to a seminar invitation.',
          ai_opportunity: {
            description:
              'Paste each email thread into Claude and ask for a draft reply matching the appropriate tone (formal for the editor, collegial for the co-author, gracious for the seminar invite). Review, personalize, and send in minutes instead of drafting from scratch.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '52 hrs',
      total_with_ai: '37 hrs',
      time_saved: '15 hrs',
    },
    quick_wins: [
      {
        title: 'Generate exam questions from your lecture notes',
        description:
          'Paste your lecture slides or notes for a unit into Claude. Ask for 10 multiple-choice and 3 free-response questions at varying Bloom\'s taxonomy levels. Get an answer key and common wrong-answer explanations. Replaces hours of exam writing.',
        time_to_implement: '10 min',
        prompt:
          'I\'m pasting my lecture notes for a [course level] economics course covering [topic, e.g., game theory and Nash equilibrium]. Please generate: 1) 10 multiple-choice questions — 3 recall, 4 application, 3 analysis — with answer keys and explanations for why each distractor is wrong 2) 3 free-response problems with parts (a), (b), (c) that build in difficulty 3) A grading rubric for each free-response question.',
      },
      {
        title: 'Summarize a journal article in 3 minutes',
        description:
          'Upload any economics working paper or journal article. AI extracts the research question, methodology, key findings, and limitations. Use for lit reviews, seminar prep, or referee reports.',
        time_to_implement: '3 min',
        prompt:
          'Please summarize this economics paper. Provide: 1) The core research question in one sentence 2) The identification strategy and data source 3) The 3 most important findings with effect sizes 4) Key limitations or threats to identification 5) How this paper relates to [your specific research area]. Keep it under 300 words.',
      },
      {
        title: 'Format Stata output into LaTeX tables instantly',
        description:
          'Paste raw Stata regression output and ask Claude to format it into a publication-ready LaTeX table with proper labels, standard errors in parentheses, and significance stars. Saves the tedious formatting work.',
        time_to_implement: '5 min',
        prompt:
          'I\'m pasting Stata regression output for [number] specifications. Please format this into a single LaTeX table suitable for [journal name, e.g., AER]. Requirements: 1) Standard errors in parentheses below coefficients 2) Stars for significance (* p<0.10, ** p<0.05, *** p<0.01) 3) Variable labels in readable English (not Stata variable names) 4) Bottom panel with N, R-squared, and fixed effects indicators 5) Table note explaining controls and clustering.\n\n[paste Stata output]',
      },
    ],
  },

  mom: {
    schedule: {
      monday: [
        {
          title: 'Morning routine & school drop-off',
          start: '06:30',
          end: '08:15',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Wake kids, oversee breakfast, pack lunches, check backpacks for homework and permission slips, load the car, and drive to two different schools for 7:45 and 8:00 drop-offs.',
          ai_opportunity: {
            description:
              'Ask Claude to build a reusable weekly lunch menu that accounts for allergies, school rules (nut-free), and what\'s already in the fridge. It generates a grocery list and a daily prep checklist so lunches take 5 minutes instead of 15.',
            time_with_ai: '10 min on Sunday',
            time_saved: 'Save ~50 min/week on lunch planning',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Meal planning & grocery order',
          start: '08:30',
          end: '09:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Plan dinners for the week based on what\'s in the pantry, the family calendar (soccer Tuesday = crockpot), and everyone\'s preferences. Build the grocery list and place an Instacart order.',
          ai_opportunity: {
            description:
              'Tell Claude what\'s in your fridge/pantry, your family\'s dietary needs, the week\'s schedule (which nights are rushed), and budget. It generates a 5-dinner menu with recipes, a consolidated grocery list organized by store section, and flags what you already have.',
            time_with_ai: '10 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Household admin — bills, appointments, forms',
          start: '10:00',
          end: '11:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Pay the electric bill, schedule the pediatrician appointment for the 6-year-old\'s checkup, fill out the school field trip permission form, and call about the dishwasher warranty.',
          ai_opportunity: {
            description:
              'Ask AI to draft a script for the warranty call with your model number and issue description, compose the appointment request email to the pediatrician, and create a checklist of all forms/deadlines from the school emails you forward to it.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'School pickup & after-school activities',
          start: '14:30',
          end: '16:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Pick up kids from school, drive to soccer practice, supervise homework in the car during practice, pick up dry cleaning on the way home.',
          ai_opportunity: {
            description:
              'Use Google Maps or Waze AI to optimize the pickup-practice-errands route. Ask Claude to explain the 4th grader\'s math homework concept (long division with remainders) in a kid-friendly way so you can help coach through it during the wait.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min on homework help',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Dinner prep & family time',
          start: '17:00',
          end: '18:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Cook Monday\'s planned dinner (sheet pan chicken), manage kitchen chaos, eat together, and clean up. Try to get the 8-year-old to eat a vegetable.',
          ai_opportunity: {
            description:
              'Ask AI for 5 ways to "hide" vegetables in meals your picky eater already likes, or get a step-by-step dinner timeline so everything finishes at the same time. It can also suggest a conversation starter game for the dinner table.',
            time_with_ai: '3 min',
            time_saved: 'Save ~10 min of stress',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'PTA meeting prep & volunteer coordination',
          start: '08:30',
          end: '09:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'As PTA fundraiser chair, draft the email to parents about the spring carnival, coordinate sign-up slots for 15 volunteer shifts, and confirm vendor bookings.',
          ai_opportunity: {
            description:
              'Give Claude the event details, shift times, and tone you want (enthusiastic but not pushy). It drafts the parent email, creates a volunteer sign-up structure, and writes individual follow-up messages for parents who said "maybe." You personalize and send.',
            time_with_ai: '10 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Research summer camps & activities',
          start: '10:00',
          end: '11:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Research summer camp options for both kids — compare dates, costs, locations, and age requirements. Cross-reference with the family vacation schedule and work calendars.',
          ai_opportunity: {
            description:
              'Tell Claude your kids\' ages, interests, your zip code, budget range, and dates to avoid. Ask it to create a comparison matrix of camp options and flag scheduling conflicts. It can also draft the registration questions you need to ask each camp.',
            time_with_ai: '15 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Organize kids\' closets for seasonal swap',
          start: '12:00',
          end: '13:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Pull out winter clothes that no longer fit, sort into donate/hand-down/keep bins, and figure out what spring/summer clothes each kid needs. Make a shopping list.',
          ai_opportunity: {
            description:
              'Ask AI to generate an age-appropriate capsule wardrobe checklist for each kid with quantities (e.g., "5 shorts, 7 t-shirts, 2 dressy outfits"). It can also suggest a system for labeling storage bins by size and season for next year.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan birthday party for 8-year-old',
          start: '14:00',
          end: '15:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'The birthday is in 3 weeks. Book the venue, plan the theme (Minecraft), design invitations, figure out the food and cake, and create the activity schedule for a 2-hour party.',
          ai_opportunity: {
            description:
              'Tell Claude the theme, number of kids, venue, budget, and your kid\'s must-haves. It generates a complete party plan: timed activity schedule, decoration list with Amazon links, a food menu, game instructions, and even a goody bag checklist.',
            time_with_ai: '15 min',
            time_saved: 'Save ~60 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Workout & self-care block',
          start: '08:30',
          end: '09:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Protected time for a workout class or home exercise while kids are at school. This is the only guaranteed personal time in the week.',
          ai_opportunity: {
            description:
              'Ask AI to build a 30-minute home workout that requires no equipment and targets the areas you want to focus on. It can create a 4-week progressive plan and suggest modifications if something hurts. Update it weekly based on how you\'re feeling.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min searching YouTube',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Deep clean kitchen & laundry marathon',
          start: '10:00',
          end: '12:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Wednesday is the deep clean day — scrub kitchen surfaces, clean out the fridge of expired items, run 3 loads of laundry through wash-dry-fold, and mop the floors.',
          ai_opportunity: {
            description:
              'Ask AI to create a "cleaning sprint" schedule that batches tasks so you\'re never waiting idle — start laundry, then clean counters while it runs, switch loads during fridge cleanout, fold while mopping dries. Maximizes the 2 hours.',
            time_with_ai: '3 min',
            time_saved: 'Save ~20 min from better sequencing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'School volunteer — classroom reading helper',
          start: '12:30',
          end: '14:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Volunteer in the 2nd grader\'s classroom during reading time. Listen to 6 students read aloud individually, help with word decoding, and fill out the teacher\'s reading log.',
          ai_opportunity: {
            description:
              'Minimal AI opportunity — this is about being present. But you can ask AI for quick strategies to help a struggling reader decode specific tricky words (silent e, vowel teams) so you feel more confident coaching in the moment.',
            time_with_ai: '3 min prep',
            time_saved: 'Save ~5 min of uncertainty',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Budget review & financial check-in',
          start: '15:00',
          end: '16:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review the family budget in the spreadsheet — categorize last week\'s spending, check if you\'re on track for the month, and flag any upcoming big expenses (car registration, camp deposits).',
          ai_opportunity: {
            description:
              'Export your bank transactions and paste into Claude. Ask it to categorize spending, compare to your budget targets, and flag categories where you\'re trending over. It can also project end-of-month totals based on current pace.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Grocery pickup & errands',
          start: '08:30',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Pick up the Instacart grocery order, return Amazon packages at UPS, drop off shoes at the cobbler, and swing by the pharmacy for the kid\'s prescription refill.',
          ai_opportunity: {
            description:
              'Ask Google Maps AI to optimize your errand route — input all stops and it gives you the fastest sequence. AI can also remind you of recurring errands by maintaining a running list you update weekly.',
            time_with_ai: '3 min',
            time_saved: 'Save ~15 min on route',
            difficulty: 'easy',
            tool: {
              name: 'Google Maps',
              url: 'https://maps.google.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Help with school project — state report',
          start: '15:30',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'The 4th grader has a state report due Friday. Help research facts about Colorado, organize the information into poster sections, and supervise the poster-making without doing it for them.',
          ai_opportunity: {
            description:
              'Ask Claude to generate age-appropriate research questions the kid can answer about their state (capital, geography, famous people, fun facts). It can create a poster layout template with labeled sections so the kid knows where each piece of information goes.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min of research guidance',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Coordinate weekend plans with other families',
          start: '17:30',
          end: '18:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Text back and forth with 3 families about Saturday\'s playdate logistics, coordinate who\'s bringing what to the potluck, and confirm the Sunday soccer game carpool.',
          ai_opportunity: {
            description:
              'Ask AI to draft a clear group text that covers all the logistics in one message instead of a 30-text thread: time, place, who\'s bringing what, carpool assignments, and rain backup plan. One organized message saves everyone time.',
            time_with_ai: '3 min',
            time_saved: 'Save ~15 min of back-and-forth',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Prep for weekend — clean house & restock',
          start: '08:30',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Quick whole-house tidy before the weekend — vacuum main rooms, clean bathrooms, take out trash/recycling, and restock paper products and snacks.',
          ai_opportunity: {
            description:
              'Use AI to create a "speed clean" checklist prioritized by what guests actually notice (entry, bathroom, kitchen counters). It generates a timed 90-minute routine so you don\'t spend 3 hours chasing perfection.',
            time_with_ai: '3 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan weekend family activities',
          start: '10:30',
          end: '11:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Figure out what to do this weekend — check weather, look up local events, balance kid activities with downtime, and coordinate with your partner\'s schedule.',
          ai_opportunity: {
            description:
              'Tell Claude your location, kids\' ages, the weather forecast, and budget. Ask for 5 weekend activity ideas that mix active and chill, plus a rough Saturday schedule that includes nap/downtime for the younger kid. It\'s like having a concierge.',
            time_with_ai: '5 min',
            time_saved: 'Save ~25 min of scrolling',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Update family calendar for next week',
          start: '12:00',
          end: '12:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review next week\'s school emails, activity schedules, work calendars, and appointment reminders. Update the shared family Google Calendar and brief your partner on the week ahead.',
          ai_opportunity: {
            description:
              'Forward all school emails and activity notices to Claude. Ask it to extract every date, time, and action item into a clean weekly calendar view with a to-do list of things to prepare (permission slips due, snack day, picture day outfit).',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Batch cook & freezer meal prep',
          start: '13:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Use Friday afternoon to prep 2-3 freezer meals for busy weeknights next week. Chop vegetables, marinate proteins, assemble casseroles, and label containers.',
          ai_opportunity: {
            description:
              'Ask AI for 3 freezer-friendly meals using ingredients you already bought this week. It generates recipes that share ingredients to minimize waste, step-by-step batch prep instructions, and labeling info (reheat temp, best-by date).',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min of recipe hunting',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '55 hrs',
      total_with_ai: '43 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a week of dinners from what\'s in your fridge',
        description:
          'Open your fridge, list what you see, and paste it into Claude. In 2 minutes you get a 5-day dinner plan with recipes that use what you have, a short grocery list for what you\'re missing, and a prep schedule for busy nights.',
        time_to_implement: '3 min',
        prompt:
          'Here is what I have in my fridge and pantry: [list items]. I need 5 weeknight dinners for a family of [X] with kids ages [ages]. Constraints: [allergies/preferences, e.g., nut-free, one kid won\'t eat spicy food]. Tuesday and Thursday are rushed (need 20-min meals). Please: 1) Plan 5 dinners using as many of these ingredients as possible 2) Give me a consolidated grocery list for anything I\'m missing 3) Note which meals can be prepped ahead.',
      },
      {
        title: 'Turn school emails into a weekly action list',
        description:
          'Forward the week\'s school newsletters, teacher emails, and activity notices to Claude. It extracts every deadline, event, and action item into one clean list. Never miss picture day or a permission slip again.',
        time_to_implement: '5 min',
        prompt:
          'I\'m pasting [X] school emails and newsletters from this week. Please: 1) Extract every date, deadline, and event into a chronological list 2) Create a to-do list of action items I need to complete (sign forms, send money, prepare items) with their due dates 3) Flag anything that needs attention in the next 48 hours 4) Note any schedule changes from the usual routine.',
      },
      {
        title: 'Draft the perfect parent group text',
        description:
          'Instead of a 40-message text thread about weekend plans, type your bullet points into Claude and get one clear, organized message covering all logistics. Copy-paste into the group chat and you\'re done.',
        time_to_implement: '2 min',
        prompt:
          'I need to send a group text to [X] families about [event, e.g., Saturday playdate at the park]. Here are the details: [time, location, what to bring, parking, rain plan]. Please draft a friendly, concise group text that covers all logistics in one message so we don\'t need a 30-text back-and-forth. Include a quick RSVP request. Keep it under 200 words and casual in tone.',
      },
      {
        title: 'Build a birthday party plan in 5 minutes',
        description:
          'Give Claude the theme, number of kids, venue, and budget. Get back a complete party plan with a timed activity schedule, decoration and supply list, food menu, and game instructions.',
        time_to_implement: '5 min',
        prompt:
          'I\'m planning a birthday party for my [age]-year-old. Theme: [theme]. Budget: $[amount]. Venue: [home/park/venue]. Number of kids: [X]. Duration: [X hours]. Please create: 1) A timed activity schedule with transitions 2) A decoration and supply checklist with estimated costs 3) A simple food menu that kids will actually eat 4) Instructions for 3 themed games or activities 5) A goody bag checklist under $[X] per kid.',
      },
    ],
  },

  'bakery-owner': {
    schedule: {
      monday: [
        {
          title: 'Early morning bake — breads & pastries',
          start: '04:00',
          end: '07:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Shape and proof sourdough loaves started yesterday, bake off croissants from frozen laminated dough, pull danish and muffins from the oven, and glaze cinnamon rolls before the 7am opening.',
          ai_opportunity: {
            description:
              'Minimal AI during active baking, but the night before you can ask AI to generate an optimized oven schedule — what goes in which oven at what temp and time — so you\'re never waiting on oven space during the morning rush.',
            time_with_ai: '5 min the night before',
            time_saved: 'Save ~15 min of oven juggling',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Morning rush — front counter & espresso',
          start: '07:00',
          end: '09:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Open the shop, set the display case, brew coffee, and work the register during the commuter rush. Handle the line, upsell combo deals, and manage the two-person morning crew.',
          ai_opportunity: {
            description:
              'Use Square or Toast\'s AI analytics to review which items sell out vs. sit in the case. Over time, AI identifies your optimal par levels by day of week so you stop overproducing muffins on Mondays and underproducing on Fridays.',
            time_with_ai: '5 min review',
            time_saved: 'Save ~$50/week in waste',
            difficulty: 'easy',
            tool: {
              name: 'Square Dashboard',
              url: 'https://squareup.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Inventory check & supplier orders',
          start: '10:00',
          end: '11:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Walk the dry storage and walk-in cooler. Count flour, butter, sugar, eggs, and seasonal fruit. Place orders with US Foods and the local dairy for Wednesday delivery.',
          ai_opportunity: {
            description:
              'Maintain a simple inventory spreadsheet and ask AI to project this week\'s usage based on last 4 weeks of sales data and any special orders. It generates the order quantities and flags items trending toward a stockout before your next delivery.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Google Sheets + Gemini',
              url: 'https://workspace.google.com/products/sheets/',
              free_tier: true,
            },
          },
        },
        {
          title: 'Decorate custom cake order',
          start: '11:30',
          end: '13:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Crumb-coat, frost, and decorate a 3-tier wedding cake tasting set and a kid\'s Bluey birthday cake. Pipe borders, add fondant details, and photograph the finished products.',
          ai_opportunity: {
            description:
              'Before decorating, ask AI to generate a color palette and design sketch based on the client\'s Pinterest inspiration photos. For character cakes, AI can create a reference guide with proportions and piping sequence so you work more efficiently.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min of planning',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Social media — photograph and post today\'s items',
          start: '14:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Style and photograph today\'s best-looking items for Instagram. Write captions, add hashtags, post a Reel of the croissant lamination process, and respond to DMs and comments.',
          ai_opportunity: {
            description:
              'Upload your bakery photos to Canva and use its AI tools to enhance them and create carousel posts. Then ask Claude to write 5 caption options for each post with relevant hashtags, a call-to-action, and your brand voice (warm, artisan, community-focused).',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Early morning bake — specialty items',
          start: '04:00',
          end: '07:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Tuesday is scone and cookie day. Bake 6 varieties of scones, 4 cookie types, and prep the sourdough starters for tomorrow\'s bread bake. Mix and portion cake batters for custom orders.',
          ai_opportunity: {
            description:
              'Ask AI to scale your recipes when you need to make 1.5x or 2x batches. Paste the original recipe and desired yield — it recalculates every ingredient, adjusting for baker\'s percentages and flagging anything that doesn\'t scale linearly (like yeast or leavening).',
            time_with_ai: '3 min',
            time_saved: 'Save ~15 min of math',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Custom order consultations (2 clients)',
          start: '09:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Meet with two clients: one planning a wedding cake tasting and one ordering 200 cookies for a corporate event. Discuss flavors, designs, timelines, and pricing.',
          ai_opportunity: {
            description:
              'Before each consult, ask AI to generate a pricing estimate based on your ingredient costs, labor hours, and markup target. It can also draft a professional quote document with itemized pricing, deposit terms, and a timeline that you customize per client.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Review weekly sales & adjust production plan',
          start: '11:00',
          end: '12:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull last week\'s sales report from the POS system. Compare actual sales vs. production quantities by item. Adjust this week\'s bake plan to reduce waste and increase high-sellers.',
          ai_opportunity: {
            description:
              'Export POS sales data and paste into Claude. Ask it to identify which items have the best margin, which are over-produced (high waste), and recommend an adjusted daily par level. It can also spot seasonal trends you might miss.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Recipe development — test new seasonal flavor',
          start: '13:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Test a lavender-lemon scone recipe for the spring menu. Make 3 variations adjusting sugar, lavender intensity, and glaze. Taste-test with staff and document the winner.',
          ai_opportunity: {
            description:
              'Ask AI to suggest flavor pairings for your seasonal concept and generate 3 recipe variations with different ratios to test. After tasting, describe the results and it will suggest adjustments — "more acid to balance the floral" — based on flavor science principles.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min of research',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Early morning bake — bread day',
          start: '04:00',
          end: '07:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Wednesday is the big bread day. Score and bake 40 sourdough loaves, 20 baguettes, and 15 focaccias. Manage steam injection timing and rotation schedules across 2 deck ovens.',
          ai_opportunity: {
            description:
              'Use a timer/scheduling app with AI to manage overlapping bake times across ovens. Input all items, their bake temps and times, and get an optimized loading sequence that maximizes oven utilization and minimizes idle time between batches.',
            time_with_ai: '5 min setup',
            time_saved: 'Save ~20 min of oven downtime',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Receive & check supplier delivery',
          start: '08:00',
          end: '08:45',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Check the US Foods delivery against the purchase order — verify quantities, check butter and dairy temps, inspect flour bag integrity, and store everything properly. Flag any shorts or damaged items.',
          ai_opportunity: {
            description:
              'Take photos of the delivery invoice and any damaged items. AI can compare the invoice to your original order, flag discrepancies, and draft a vendor email about shortages or quality issues so you get credit on the next order.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Bookkeeping & payroll',
          start: '10:00',
          end: '11:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Enter this week\'s invoices into QuickBooks, reconcile the business checking account, review employee timesheets, and submit biweekly payroll for the 4-person team.',
          ai_opportunity: {
            description:
              'Photograph invoices and receipts — AI-powered OCR in QuickBooks extracts amounts and auto-categorizes expenses. Ask Claude to review your P&L trends and flag any expense categories growing faster than revenue.',
            time_with_ai: '30 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'QuickBooks',
              url: 'https://quickbooks.intuit.com',
              free_tier: false,
            },
          },
        },
        {
          title: 'Plan weekend special & farmers market prep',
          start: '13:00',
          end: '14:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Decide the weekend featured special (seasonal pie? new cookie?), plan production quantities for Saturday\'s farmers market booth, and create the signage.',
          ai_opportunity: {
            description:
              'Ask Claude to analyze your past farmers market sales by item and weather condition, then recommend which products to bring and in what quantities this Saturday. It can also generate eye-catching sign copy and a pricing strategy for market vs. shop prices.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Early morning bake — pastry & prep day',
          start: '04:00',
          end: '07:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Bake off daily pastries and start prep for the weekend: laminate croissant dough (3-day process), mix and portion cookie doughs for freezing, and prepare cake layers for Saturday custom orders.',
          ai_opportunity: {
            description:
              'Create a multi-day prep timeline in AI — input everything that needs to be ready by Saturday with lead times (croissant dough = 3 days, sourdough starter = 2 days, cookie dough = overnight freeze). It builds a backward-planning calendar so nothing gets missed.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Staff training — new hire on espresso',
          start: '09:00',
          end: '10:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Train the new part-time employee on the espresso machine — dialing in the grind, steaming milk, latte art basics, and the menu of specialty drinks.',
          ai_opportunity: {
            description:
              'Ask AI to generate a step-by-step espresso training checklist with photos descriptions, common mistakes and fixes, and a skills sign-off sheet. Creates a consistent training document you can reuse for every new hire.',
            time_with_ai: '10 min one-time',
            time_saved: 'Save ~30 min per new hire',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Update website & online ordering menu',
          start: '11:00',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Update the website with new seasonal items, adjust online ordering availability, upload new product photos, and update the catering menu PDF.',
          ai_opportunity: {
            description:
              'Ask AI to write SEO-friendly product descriptions for new menu items — describe the flavor profile, ingredients, and what makes it special. It can also suggest seasonal keywords and draft the email blast announcing new items.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Respond to catering inquiries & custom order emails',
          start: '13:00',
          end: '14:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Reply to 5-6 emails from potential catering clients and custom cake inquiries. Provide quotes, confirm flavor selections, and schedule tasting appointments.',
          ai_opportunity: {
            description:
              'Paste client emails into Claude with your pricing sheet and availability. It drafts personalized responses for each inquiry with pricing, next steps, and a warm tone that matches your brand. You review, adjust, and send.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Early morning bake — weekend prep heavy',
          start: '04:00',
          end: '08:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Friday is the biggest production day. Bake double quantities of everything for Saturday. Pull croissant dough from the cold proof, shape, egg-wash, and bake 60 croissants. Prepare all farmers market packaging.',
          ai_opportunity: {
            description:
              'Use your AI-generated production schedule to stay on track during the heaviest bake day. Having the oven timing, cooling schedules, and packaging sequence pre-planned means you spend zero mental energy on logistics.',
            time_with_ai: '0 min (planned earlier)',
            time_saved: 'Save ~20 min of decision fatigue',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Weekly food cost analysis',
          start: '10:00',
          end: '11:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Calculate this week\'s food cost percentage — total ingredient costs vs. total sales. Check if individual items are hitting your 30% food cost target and adjust pricing if needed.',
          ai_opportunity: {
            description:
              'Paste your ingredient invoices and POS sales data into Claude. Ask it to calculate food cost by item category, flag items above your target margin, and suggest price adjustments or recipe modifications to hit your numbers.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Content batch — schedule next week\'s social media',
          start: '12:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Select the best photos from this week, plan 5 posts for next week (including a behind-the-scenes Reel and a customer spotlight), write all captions, and schedule in Later.',
          ai_opportunity: {
            description:
              'Give Claude your content pillars (behind-the-scenes, product showcase, customer love, seasonal promo) and this week\'s photo inventory. It plans a balanced content calendar, writes captions with engagement hooks, and suggests the best posting times for bakery audiences.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Pack farmers market supplies & final prep',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Load the van with market tent, tables, signage, bags, a card reader, and the cash box. Package all baked goods for transport and create the product/price labels.',
          ai_opportunity: {
            description:
              'Use your AI-generated farmers market packing checklist that you built once and update seasonally. It ensures nothing gets left behind — tent stakes, extension cord, hand sanitizer, business cards — and organizes the van loading order for easy setup.',
            time_with_ai: '0 min (built once)',
            time_saved: 'Save ~10 min of remembering',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '58 hrs',
      total_with_ai: '45 hrs',
      time_saved: '13 hrs',
    },
    quick_wins: [
      {
        title: 'Scale any recipe to any yield instantly',
        description:
          'Paste your recipe and the desired new yield into Claude. It recalculates every ingredient using baker\'s percentages, flags non-linear scaling issues (leavening, yeast), and outputs the scaled recipe in your preferred format.',
        time_to_implement: '2 min',
        prompt:
          'Here is my recipe for [item, e.g., sourdough boule] that makes [X] units:\n\n[paste recipe with weights]\n\nPlease scale this to make [Y] units. Use baker\'s percentages. Flag any ingredients that don\'t scale linearly (yeast, salt, leavening). Output the final recipe in grams with ounce equivalents in parentheses.',
      },
      {
        title: 'Write product descriptions for your website',
        description:
          'Describe 5 menu items in plain language. AI writes appetizing, SEO-friendly descriptions that make people want to order online. Update your whole menu in 15 minutes.',
        time_to_implement: '15 min for the whole menu',
        prompt:
          'I own a [style, e.g., artisan sourdough] bakery called [name] in [location]. Please write product descriptions for my website for these items: 1) [item + brief notes, e.g., "chocolate croissant — dark chocolate batons, 3-day laminated dough"] 2) [item] 3) [item]. Each description should be 2-3 sentences, emphasize what makes it special, include relevant keywords for SEO, and make the reader hungry. Tone: [warm/rustic/modern/playful].',
      },
      {
        title: 'Generate a weekly social media caption batch',
        description:
          'Give Claude your bakery\'s brand voice, this week\'s specials, and your content pillars. Get 5-7 ready-to-post captions with hashtags and calls-to-action in one sitting.',
        time_to_implement: '10 min',
        prompt:
          'I run [bakery name], a [style] bakery. My brand voice is [warm/artisan/playful/community-focused]. This week\'s specials are: [item 1], [item 2]. My content pillars are: behind-the-scenes baking, product beauty shots, customer spotlights, and seasonal promos. Please write 5 Instagram captions — one for each pillar plus a wildcard. Include relevant hashtags (mix of popular and niche bakery tags), a call-to-action in each, and suggest the best day/time to post each one.',
      },
    ],
  },

  'hair-stylist': {
    schedule: {
      monday: [
        {
          title: 'Open salon & prep stations',
          start: '08:30',
          end: '09:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Unlock the salon, turn on lights and music, sanitize stations, lay out tools, check the appointment book, and prep color bowls for the first clients.',
          ai_opportunity: {
            description:
              'Use AI to review today\'s appointment list and auto-generate a prep checklist — which color formulas to pre-mix, which tools to have at each station, and time buffers between appointments. Prevents scrambling between clients.',
            time_with_ai: '3 min',
            time_saved: 'Save ~10 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — balayage & cut (Sarah M.)',
          start: '09:00',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Full balayage highlight session on long hair — consultation, sectioning, painting 40+ foils, processing time, toner, blowout, and finishing cut. Document the color formula in client notes.',
          ai_opportunity: {
            description:
              'Before the appointment, upload the client\'s inspiration photos to Claude and ask it to describe the technique and formulation approach. During processing time, have AI draft the client notes with formula details so you don\'t forget ratios after rinsing.',
            time_with_ai: '5 min',
            time_saved: 'Save ~10 min on notes',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — men\'s cut & beard trim (Jason K.)',
          start: '12:15',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Quick turnaround men\'s cut — consult on length and style, clipper fade on sides, scissor work on top, blend the beard, and style with product.',
          ai_opportunity: {
            description:
              'Minimal AI during the actual cut. But for newer stylists, AI can help decode client requests — paste "I want something like a textured crop but not too short on top" and get a technical breakdown of guard lengths, layering approach, and product recommendations.',
            time_with_ai: '2 min if needed',
            time_saved: 'Save ~5 min of guessing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Respond to booking requests & DMs',
          start: '13:00',
          end: '13:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'During the lunch break, reply to 8-10 Instagram DMs asking about availability, pricing, and services. Confirm tomorrow\'s appointments via text. Reschedule a cancellation.',
          ai_opportunity: {
            description:
              'Paste your common inquiry types into Claude and generate template responses for pricing questions, availability checks, and consultation requests. Customize each one with the client\'s name and details. Cuts response time dramatically.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — color correction (Amanda R.)',
          start: '14:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Color correction on a client who went too dark with box dye. Strand test, color remover application, tone adjustment, deep condition, and blowout. High-stakes service requiring careful formulation.',
          ai_opportunity: {
            description:
              'Describe the client\'s current color situation, target shade, and hair condition to Claude. Ask for a formulation strategy including developer volume, processing time estimates, and which bond-building treatment to use during the service. Use as a second opinion alongside your expertise.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min of second-guessing',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Education morning — online class on lived-in color',
          start: '08:30',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Tuesday mornings are blocked for continuing education. Today: watch a masterclass on "lived-in color" placement techniques, take notes on sectioning patterns, and practice on a mannequin head.',
          ai_opportunity: {
            description:
              'After watching the class, paste your notes into Claude and ask it to organize them into a step-by-step technique reference card you can tape to your mirror. It can also generate practice exercises to try on your mannequin before using it on clients.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min of organizing notes',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — haircut & blowout (Maria L.)',
          start: '10:30',
          end: '11:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Women\'s cut and style — consult on face shape and lifestyle, wash, precision cut with layering, and a voluminous blowout finish.',
          ai_opportunity: {
            description:
              'Minimal AI during the service itself. But for consultation, you can photograph the client\'s face shape and ask AI to suggest the 3 most flattering cut styles based on their features and maintenance preferences.',
            time_with_ai: '2 min',
            time_saved: 'Save ~5 min on consultation',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Product inventory & reorder',
          start: '12:00',
          end: '12:45',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Count retail product inventory (shampoos, conditioners, styling products) and professional supplies (color tubes, developer, foils). Reorder anything below par level from the distributor.',
          ai_opportunity: {
            description:
              'Maintain an inventory spreadsheet and ask AI to predict reorder timing based on usage rate. It flags products trending toward stockout before your next order date and calculates the most cost-effective order quantities to hit distributor minimums for free shipping.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Google Sheets + Gemini',
              url: 'https://workspace.google.com/products/sheets/',
              free_tier: true,
            },
          },
        },
        {
          title: 'Clients — back-to-back cuts & styles',
          start: '13:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Four back-to-back appointments: two women\'s cuts, one teen\'s first color (highlights), and one bridal trial. Each includes consultation, service, and retail product recommendations.',
          ai_opportunity: {
            description:
              'For the bridal trial, ask AI to generate a detailed service timeline working backward from the wedding day — trial date, color touch-up schedule, treatment plan, and day-of timing. Present it as a professional bridal hair plan the client can share with her coordinator.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Content creation — film transformation Reel',
          start: '08:30',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Film a before/after transformation video with today\'s first client (with permission). Set up ring light, film clips during the service, and capture the final reveal. This is your primary marketing channel.',
          ai_opportunity: {
            description:
              'Ask AI to suggest 5 trending Reel formats for hair transformations, write a script for your voiceover, and generate caption copy with hashtags optimized for the hair community. It can also suggest the best trending audio to use.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — full highlight & gloss (Jennifer T.)',
          start: '10:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Full head of foil highlights with a demi-permanent gloss finish. Section, foil, process, rinse, tone, gloss, blowout, and style. Update formula in the client record.',
          ai_opportunity: {
            description:
              'Pull the client\'s previous formula from your notes. Ask AI to suggest a seasonal update — e.g., brighter pieces for spring — while staying within the same tonal family. It can also calculate the exact amount of color to mix to avoid waste on a full head of foils.',
            time_with_ai: '3 min',
            time_saved: 'Save ~10 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Consultation — new client wanting a big change',
          start: '14:00',
          end: '14:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Free consultation with a new client wanting to go from brunette to platinum blonde. Assess hair health, set realistic expectations, plan a multi-session timeline, and provide a price estimate.',
          ai_opportunity: {
            description:
              'Describe the client\'s starting level, hair history (previous color, heat damage, porosity), and target shade. Ask Claude for a multi-session lightening plan with volume recommendations, bond treatments at each step, and a realistic timeline. Present it as a professional treatment plan.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client — cut & color touch-up (Diane W.)',
          start: '15:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Root touch-up on a 6-week growth using her regular formula, trim half an inch, and blowout. Quick retail conversation about the new leave-in conditioner.',
          ai_opportunity: {
            description:
              'AI can help with retail recommendations — describe the client\'s hair type, concerns (frizz, dryness, color fade), and the products you carry. It generates a personalized 3-product recommendation script with talking points for each.',
            time_with_ai: '3 min',
            time_saved: 'Save ~5 min + higher retail sales',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Social media — post this week\'s content',
          start: '08:30',
          end: '09:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Edit Wednesday\'s transformation video in CapCut, post to Instagram Reels and TikTok. Schedule 3 more posts for the week — a styling tip carousel, a product recommendation, and a client review repost.',
          ai_opportunity: {
            description:
              'Use Canva for carousel design and ask Claude to write all captions in batch — the Reel caption with trending hashtags, a carousel "5 tips for color longevity" script, and a client testimonial repost caption. Schedule everything at once.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Clients — full day of appointments',
          start: '10:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Thursday is the busiest day: 6 appointments back to back — two cuts, one balayage, one color correction, one blowout for an event, and one keratin treatment. No breaks except during processing times.',
          ai_opportunity: {
            description:
              'Use AI to build a "processing time task list" — during the 30-45 minutes a color is developing, AI suggests what to knock out: reply to 3 DMs, restock foils, eat lunch. Turns dead time into productive time without leaving the salon floor.',
            time_with_ai: '5 min to set up',
            time_saved: 'Save ~30 min of wasted processing time',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'End-of-day clean & restock',
          start: '17:00',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Deep-clean the station, sanitize all tools, sweep hair, restock color tubes and foils, and prep anything needed for Friday\'s first appointment.',
          ai_opportunity: {
            description:
              'Use a recurring checklist app to ensure nothing gets missed during cleanup. AI can generate a station-closing checklist tailored to your setup and the state board sanitation requirements for your license.',
            time_with_ai: '5 min one-time',
            time_saved: 'Save ~5 min daily',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Review weekly bookings & revenue',
          start: '08:30',
          end: '09:15',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review this week\'s completed appointments, total revenue, retail sales, and tip income. Compare to last week and same week last year. Check next week\'s book for gaps.',
          ai_opportunity: {
            description:
              'Export your booking and revenue data into Claude. Ask it to calculate average service ticket, retail attachment rate, and revenue per hour. It spots trends — like Mondays being consistently underbooked — and suggests promotional strategies to fill gaps.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Clients — Friday appointment block',
          start: '09:30',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Five Friday appointments — mostly blowouts and cuts for the weekend. Faster-paced than color days. Includes one bridal party blowout (3 women together).',
          ai_opportunity: {
            description:
              'For the bridal party, ask AI to create a timing schedule — stagger arrival times so each person\'s blowout finishes in sequence for a group photo moment at the end. Present it professionally to the bride to coordinate.',
            time_with_ai: '5 min',
            time_saved: 'Save ~10 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plan next week\'s schedule & confirm appointments',
          start: '15:30',
          end: '16:15',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review next week\'s appointment book. Send confirmation texts to all clients, identify openings to fill, and block off time for a product education class on Tuesday.',
          ai_opportunity: {
            description:
              'Ask AI to draft personalized confirmation messages for each client that include their service, any prep instructions (e.g., "come with clean, dry hair for the keratin"), and a gentle retail suggestion based on their last visit notes.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Bookkeeping — track income & expenses',
          start: '16:30',
          end: '17:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Log this week\'s income (service revenue, tips, retail commissions), enter supply expenses, and calculate net weekly earnings. Update the monthly tracking spreadsheet.',
          ai_opportunity: {
            description:
              'Paste your income and expense numbers into Claude. It calculates your net, compares to your monthly target, and projects whether you\'re on track. It can also categorize expenses for tax purposes (supplies, education, booth rent, insurance).',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '45 hrs',
      total_with_ai: '34 hrs',
      time_saved: '11 hrs',
    },
    quick_wins: [
      {
        title: 'Batch-write a week of Instagram captions in 10 minutes',
        description:
          'Give Claude your brand voice, this week\'s best before/after photos, and your content pillars. Get 5-7 captions with hashtags, CTAs, and posting schedule — all ready to copy-paste into your scheduling app.',
        time_to_implement: '10 min',
        prompt:
          'I\'m a hair stylist at [salon name] in [city]. My brand voice is [chic/edgy/warm/luxe]. This week I have these content pieces: 1) [Before/after balayage transformation] 2) [Styling tip — how to curl with a flat iron] 3) [Client testimonial] 4) [New product launch]. Please write an Instagram caption for each with: engaging hook first line, 2-3 sentences of body copy, a call-to-action, and 15 relevant hashtags mixing popular (#hairgoals) and niche (#[city]hairstylist) tags.',
      },
      {
        title: 'Create a client consultation form you can reuse',
        description:
          'Ask AI to generate a thorough new-client intake form covering hair history, allergies, styling habits, inspiration references, and lifestyle. Use digitally or print for every new client.',
        time_to_implement: '5 min one-time',
        prompt:
          'Create a new-client consultation form for a hair salon that covers: 1) Personal info (name, contact, how they found us) 2) Hair history (previous color, chemical treatments, heat use) 3) Scalp/allergy concerns 4) Lifestyle questions (how much time on styling daily, workout frequency) 5) Style preferences with space for inspiration photo references 6) Service expectations and budget comfort level. Make it professional but approachable. Format as a clean form I can print or convert to a Google Form.',
      },
      {
        title: 'Generate personalized retail recommendations for every client',
        description:
          'Describe a client\'s hair type, concerns, and current routine. AI suggests exactly which products from your shelf to recommend and gives you natural talking points so it feels helpful, not salesy.',
        time_to_implement: '2 min per client',
        prompt:
          'My client has [hair type, e.g., fine, color-treated, wavy] hair. Their main concerns are [e.g., frizz, volume, color fading]. They currently use [products or "drugstore products"]. I carry these brands: [brand 1, brand 2]. Please recommend a 3-product routine from my brands with: 1) The specific product name 2) Why it addresses their concern 3) A natural way I can bring it up during the appointment without being pushy.',
      },
    ],
  },

  'formula-1-driver': {
    schedule: {
      monday: [
        {
          title: 'Physical training — gym session',
          start: '06:30',
          end: '08:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Two-hour session with the performance trainer focusing on neck and core strength for G-force endurance, plus reaction-time drills. Includes 30 minutes of cardio for heat tolerance and VO2 max.',
          ai_opportunity: {
            description:
              'Use AI to analyze training data from your wearable (heart rate zones, recovery metrics, sleep quality) and adjust today\'s workout intensity. It can flag overtraining risks and suggest periodization adjustments based on the race calendar.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min of manual data review',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Race weekend debrief with engineers',
          start: '09:30',
          end: '11:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review telemetry data from last weekend\'s Grand Prix with the race engineer and performance team. Analyze sector times, tire degradation curves, braking points, and compare to teammate\'s data overlay.',
          ai_opportunity: {
            description:
              'Upload telemetry CSVs to Claude and ask it to identify the 5 biggest lap-time deltas between you and your teammate, broken down by corner. It can overlay throttle, brake, and steering traces to pinpoint where technique differences cost or gain time.',
            time_with_ai: '20 min',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Simulator session — next circuit preparation',
          start: '13:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Two and a half hours in the driver-in-the-loop simulator working on setup for next weekend\'s circuit. Test different rear wing levels, brake bias settings, and differential maps across fuel loads.',
          ai_opportunity: {
            description:
              'Feed simulator lap data into AI to compare setup permutations. It can rank which setup changes yielded the biggest gains per sector, flag setups that traded single-lap speed for poor tire life, and suggest the optimal starting configuration for Friday practice.',
            time_with_ai: '15 min post-session',
            time_saved: 'Save ~30 min of manual comparison',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Media obligations — team social content',
          start: '16:00',
          end: '17:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Film content for the team\'s social media channels — a "day in the life" segment, answer fan questions for an Instagram Q&A, and record a short segment for the team\'s YouTube channel.',
          ai_opportunity: {
            description:
              'Ask AI to generate witty, on-brand answers to fan Q&A questions that sound natural but stay within team PR guidelines. It can also suggest 5 behind-the-scenes content ideas that humanize you without revealing sensitive car performance details.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'Morning run & recovery session',
          start: '06:30',
          end: '08:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Low-intensity 45-minute run for active recovery, followed by 30 minutes of physiotherapy — deep tissue work on the neck, shoulders, and lower back to manage the cumulative G-force load.',
          ai_opportunity: {
            description:
              'AI can analyze your weekly training load alongside the race calendar and suggest recovery session intensity. On weeks before a race, it recommends dialing back; during testing blocks, it ramps up. Keeps periodization consistent without a daily check-in with the trainer.',
            time_with_ai: '3 min',
            time_saved: 'Save ~10 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Strategy meeting — race planning for next GP',
          start: '09:00',
          end: '10:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Meet with the chief strategist and race engineer to discuss tire strategy options, weather scenarios, pit stop windows, and likely competitor strategies for next weekend based on historical data and practice simulations.',
          ai_opportunity: {
            description:
              'Ask AI to compile historical race data for the upcoming circuit — past tire degradation rates, safety car probability, average pit stop deltas, and how weather has affected strategy in previous years. Arrive at the meeting with a data-informed perspective.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~40 min of manual research',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Simulator session — race start & overtaking practice',
          start: '11:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Practice race starts from various grid positions, focusing on clutch bite point consistency, reaction time, and first-corner positioning. Then run overtaking scenarios at the upcoming circuit\'s key passing zones.',
          ai_opportunity: {
            description:
              'AI can analyze your start performance data over the last 20 simulated starts — clutch paddle position vs. launch RPM vs. wheelspin — and identify the optimal bite point window. Present the data to the engineers for fine-tuning the real car\'s clutch mapping.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Personal brand — review sponsor content requests',
          start: '14:00',
          end: '15:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Review content requests from personal sponsors — film a 30-second watch brand ad, approve social media posts your management team drafted, and plan a sponsor appearance at next week\'s race.',
          ai_opportunity: {
            description:
              'Ask AI to review the drafted sponsor posts against your personal brand guidelines and suggest edits that sound authentic to your voice. It can also draft talking points for the sponsor appearance that balance brand obligations with your natural personality.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Physical training — neck & reaction time focus',
          start: '06:30',
          end: '08:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'High-intensity neck training with the harness rig simulating lateral G-forces. Follow with Batak reaction board drills targeting sub-200ms reaction times. Finish with core stability on the BOSU ball.',
          ai_opportunity: {
            description:
              'Upload your Batak reaction scores and neck endurance times to a spreadsheet. Ask AI to trend your performance over the season, flag plateaus, and suggest variation exercises from sports science literature to break through stagnation.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Technical briefing — car development updates',
          start: '09:30',
          end: '11:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Attend a briefing from the aero and vehicle dynamics teams on upcoming car upgrades. Review CFD and wind tunnel data for a new floor edge design, discuss expected performance gain, and provide driver feedback on predicted handling characteristics.',
          ai_opportunity: {
            description:
              'Before the briefing, ask AI to explain the aerodynamic principles behind floor edge modifications in ground-effect cars — downforce generation vs. drag trade-offs — so you can ask more technically informed questions and give better feedback to the engineers.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min of background reading',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Simulator session — long run pace & tire management',
          start: '13:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Run full race-distance simulations focusing on tire management — practicing how to adjust driving style to extend stint lengths. Monitor tire temperature and degradation across different driving modes.',
          ai_opportunity: {
            description:
              'After the session, feed stint data (lap times, tire temps, degradation rate) into AI and ask it to model which driving style adjustments produced the best lap-time vs. tire-life trade-off. It can create a stint strategy recommendation for the race engineer.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Media — pre-race press conference prep',
          start: '16:00',
          end: '17:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Work with the team\'s PR manager to prepare for Thursday\'s FIA press conference. Anticipate journalist questions about recent results, teammate dynamics, and technical controversies. Practice key messages.',
          ai_opportunity: {
            description:
              'Ask AI to generate the 15 most likely press conference questions based on recent race results, championship standings, and trending F1 news narratives. It can draft suggested responses that are media-savvy — honest but not headline-generating in the wrong way.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Travel to race circuit',
          start: '06:00',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Fly to the race venue. Use travel time to review onboard camera footage from previous years at this circuit, study corner entry speeds, and visualize the lap mentally.',
          ai_opportunity: {
            description:
              'Ask AI to compile a circuit-specific cheat sheet: corner-by-corner braking references, typical setup direction, DRS zones, pit entry nuances, and historical incidents to be aware of. A single reference document for the flight.',
            time_with_ai: '10 min',
            time_saved: 'Save ~30 min of compiling notes',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Track walk with engineers',
          start: '14:00',
          end: '15:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Walk the entire circuit with the race engineer noting track surface changes, new curb profiles, repaved sections, and potential setup implications. Photograph key corners and bumps.',
          ai_opportunity: {
            description:
              'After the track walk, dictate your observations into a voice memo. Paste the transcript into Claude and ask it to organize your notes by corner number with photos, flag differences from last year, and format it as a reference document to share with the engineering team.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min of note organization',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'FIA press conference & media pen',
          start: '16:00',
          end: '17:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend the official FIA Thursday press conference, then move to the media pen for 45 minutes of one-on-one interviews with TV crews, print journalists, and podcast hosts.',
          ai_opportunity: {
            description:
              'You\'re already prepped from Wednesday. During the media pen, your PR manager can use Claude in real-time to monitor social media reactions to your quotes and flag if anything is being taken out of context so you can clarify in subsequent interviews.',
            time_with_ai: '0 min (PR team runs it)',
            time_saved: 'Saves reputation management time',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Free Practice 1 — setup & preparation',
          start: '07:00',
          end: '09:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Pre-session briefing with engineers on the FP1 run plan: aero rakes, tire pressure sweeps, and baseline setup evaluation. Review the order of run plans and radio communication protocols.',
          ai_opportunity: {
            description:
              'AI can cross-reference the planned run plan against weather forecasts, support race schedules that affect track conditions, and historical FP1 data for this circuit. It flags if conditions will be significantly different from what the sim predicted.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Free Practice 1 session',
          start: '09:30',
          end: '10:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'First on-track session of the weekend. Run the FP1 program: installation lap, aero eval runs, tire comparison runs, and long-run pace assessment. Provide real-time radio feedback on car balance.',
          ai_opportunity: {
            description:
              'Minimal AI during the session itself — you\'re driving. But the engineering team uses AI-powered tools to analyze telemetry in real-time, compare to sim predictions, and have setup change recommendations ready the moment you return to the garage.',
            time_with_ai: '0 min (engineering team)',
            time_saved: 'Faster setup convergence',
            difficulty: 'advanced',
            tool: {
              name: 'ATLAS (McLaren Applied)',
              url: 'https://www.mclarenapplied.com',
              free_tier: false,
            },
          },
        },
        {
          title: 'FP1 debrief & setup changes',
          start: '11:00',
          end: '12:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Immediate post-session debrief. Review sector times, tire data, and car balance feedback. Agree on setup changes for FP2: spring rates, anti-roll bar, front wing angle, and differential settings.',
          ai_opportunity: {
            description:
              'AI can instantly compare your FP1 telemetry to the morning\'s sim baseline and highlight the 3 biggest discrepancies. This focuses the debrief on what actually differed from prediction rather than reviewing everything sequentially.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Free Practice 2 & evening debrief',
          start: '14:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Second practice session with updated setup, followed by a comprehensive debrief. Run qualifying simulations and race-pace runs. Post-session: review data, finalize setup direction for Saturday, and plan qualifying strategy.',
          ai_opportunity: {
            description:
              'After FP2, AI can rank all setup permutations tested across both sessions by sector time improvement, generate a summary comparison table, and recommend the optimal qualifying vs. race setup compromise. Gives the team a data-driven starting point for the evening engineering meeting.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min',
            difficulty: 'advanced',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
      ],
    },
    summary: {
      total_weekly_hours: '50 hrs',
      total_with_ai: '38 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a circuit-specific preparation cheat sheet',
        description:
          'Before traveling to any race venue, ask Claude to compile a single-page reference document covering corner-by-corner notes, historical strategies, weather patterns, and key overtaking zones. Review it on the flight instead of flipping through 10 different sources.',
        time_to_implement: '10 min',
        prompt:
          'I\'m an F1 driver preparing for the [Grand Prix name] at [circuit name]. Please compile a race preparation cheat sheet covering: 1) Corner-by-corner breakdown with typical gear, braking reference, and common mistakes 2) DRS zones and best overtaking opportunities 3) Pit lane details (entry speed limit, pit lane time loss) 4) Historical tire strategy patterns for this race (most common 1-stop vs. 2-stop) 5) Average safety car probability based on recent years 6) Key weather considerations for this time of year. Format as a single reference document I can review during travel.',
      },
      {
        title: 'Analyze telemetry gaps vs. teammate in 5 minutes',
        description:
          'Export your sector time and speed trace data alongside your teammate\'s. Paste into Claude and ask it to pinpoint exactly where you\'re gaining or losing time, broken down by corner, and suggest driving style adjustments.',
        time_to_implement: '5 min',
        prompt:
          'I\'m comparing my telemetry to my teammate for [session, e.g., FP2 at Silverstone]. Here is the data for our best laps:\n\n[paste sector times, speed traces, or min-corner speeds by turn]\n\nPlease: 1) Identify the 5 corners where the biggest time deltas exist 2) For each, explain what the data suggests about the driving style difference (later braking, earlier throttle, different line) 3) Suggest which differences are likely setup-related vs. driving technique 4) Prioritize which changes would yield the biggest gain for the least risk.',
      },
      {
        title: 'Prepare for press conferences with predicted Q&A',
        description:
          'Ask AI to predict the 15 most likely journalist questions based on current F1 storylines, your recent results, and championship standings. Draft talking points for each so you walk in prepared and composed.',
        time_to_implement: '10 min',
        prompt:
          'I\'m an F1 driver preparing for a press conference before the [Grand Prix name]. Current context: I\'m P[X] in the championship with [X] points. Last race I finished P[X] after [brief summary]. My team recently [any relevant news]. Teammate is P[X]. Please: 1) List the 15 most likely questions journalists will ask 2) For each, suggest a response that is honest, composed, and media-savvy 3) Flag 3 "trap questions" that could generate negative headlines if answered carelessly, and provide safe but genuine deflections.',
      },
      {
        title: 'Compile a race strategy options brief',
        description:
          'Before the strategy meeting, ask AI to model different pit stop scenarios using historical degradation data for the circuit. Walk into the meeting with an informed perspective alongside the strategist\'s official models.',
        time_to_implement: '10 min',
        prompt:
          'I\'m preparing for a race strategy meeting for the [Grand Prix name]. The race is [X] laps. Available compounds are [C1/C2/C3 or hard/medium/soft]. Pit lane time loss is approximately [X] seconds. Historical data suggests tire degradation of roughly [X] seconds/lap on softs and [X] on hards at this circuit. Please model: 1) Optimal 1-stop strategy (which compounds and lap window to pit) 2) Optimal 2-stop strategy 3) What race circumstances (safety car, rain threat) would favor each 4) At which lap does an undercut or overcut become viable. Present as a clean comparison table.',
      },
    ],
  },
};
