export const mocksBatch3 = {
  'construction-manager': {
    schedule: {
      monday: [
        {
          title: 'Review project schedules & weekly lookahead',
          start: '06:00',
          end: '07:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Open Primavera or MS Project to review critical path tasks for all active jobs. Update the 3-week lookahead schedule, check milestone dates against contract deadlines, and flag tasks at risk of slipping.',
          ai_opportunity: {
            description:
              'Paste your task list with durations, dependencies, and percent-complete into Claude. Ask it to identify tasks on the critical path most likely to slip, suggest resequencing options, and draft a one-page lookahead summary you can hand to your superintendent.',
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
          title: 'Subcontractor coordination calls',
          start: '07:30',
          end: '09:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Call electrical, mechanical, and concrete subs to confirm crew sizes, material deliveries, and sequencing for the week. Resolve any access or staging conflicts between trades.',
          ai_opportunity: {
            description:
              'Before calls, paste the week\'s schedule into Claude and ask it to generate a per-trade summary showing each sub\'s scope this week, required access areas, and delivery windows. Use the output as a call script to keep each conversation focused and under 10 minutes.',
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
          title: 'Morning site walkthrough & safety check',
          start: '09:30',
          end: '11:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Walk the active jobsite checking housekeeping, fall protection compliance, trench shoring, scaffold tags, and fire extinguisher placement. Document hazards with photos and issue corrective actions.',
          ai_opportunity: {
            description:
              'Photograph each hazard or deficiency during your walk. Upload the batch to Claude and ask it to generate a formatted safety observation report with location, hazard description, OSHA reference standard, corrective action, and responsible party columns.',
            time_with_ai: '15 min',
            time_saved: 'Save ~45 min on report writing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Budget tracking & cost report review',
          start: '13:00',
          end: '14:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Compare actual costs to budget by CSI division. Review subcontractor pay applications, flag cost overruns, update the cost-to-complete forecast, and identify potential change order recoveries.',
          ai_opportunity: {
            description:
              'Export your cost report to a spreadsheet and paste it into Claude. Ask it to flag every line item where actual cost exceeds 80% of budget with less than 60% of work complete, calculate projected overruns, and suggest which variances are recoverable through change orders vs. value engineering.',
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
          title: 'Permit & inspection status tracking',
          start: '15:00',
          end: '16:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Check status of pending building permits, schedule required inspections (structural, mechanical, electrical rough-in), and verify that previous inspection corrections have been completed before re-inspection.',
          ai_opportunity: {
            description:
              'Maintain a permit tracker in Notion and use Notion AI to auto-sort by urgency, flag inspections that must happen before downstream work can proceed, and draft inspection request emails to the building department with the correct permit numbers and scope descriptions.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so/product/ai',
              free_tier: true,
            },
          },
        },
      ],
      tuesday: [
        {
          title: 'OAC meeting prep & agenda',
          start: '06:30',
          end: '07:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Prepare for the Owner-Architect-Contractor meeting by assembling the current schedule update, RFI log, submittal status, change order log, and outstanding issues list into a single meeting package.',
          ai_opportunity: {
            description:
              'Paste your RFI log, submittal tracker, and change order list into Claude and ask it to generate a formatted OAC agenda with status summaries, days outstanding for each open item, and recommended discussion priorities ranked by schedule impact.',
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
          title: 'OAC meeting',
          start: '08:00',
          end: '09:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Lead the weekly Owner-Architect-Contractor meeting. Walk through schedule, RFIs, submittals, change orders, and any field coordination issues requiring design input.',
          ai_opportunity: {
            description:
              'Record the meeting or take rough notes, then paste them into Claude. Ask it to extract action items with owners and due dates, summarize key decisions, and draft the meeting minutes in your standard format for distribution within 24 hours.',
            time_with_ai: '10 min post-meeting',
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
          title: 'RFI drafting & response review',
          start: '10:00',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft new RFIs for field-discovered conflicts between structural and MEP drawings. Review architect responses to outstanding RFIs and distribute to affected trades.',
          ai_opportunity: {
            description:
              'Describe the field conflict (what drawing sheets, what trades, what the issue is) to Claude and ask it to draft a clear, professional RFI with the correct references, suggested resolution, and schedule impact statement. Cuts drafting from 20 minutes per RFI to 5.',
            time_with_ai: '30 min for 3-4 RFIs',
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
          title: 'Material delivery coordination',
          start: '13:00',
          end: '14:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Confirm delivery dates for structural steel, precast panels, and roofing materials. Coordinate crane availability and staging areas with the site superintendent.',
          ai_opportunity: {
            description:
              'Use Notion AI to maintain a material delivery tracker that auto-flags items arriving within 5 days, checks for staging conflicts, and generates daily delivery briefings the superintendent can hand to the gate security.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so/product/ai',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Daily foreman coordination meeting',
          start: '06:00',
          end: '06:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Meet with site superintendent and trade foremen to review the day\'s work plan, resolve any overnight issues, confirm crew assignments, and discuss sequencing for concrete pours.',
          ai_opportunity: {
            description:
              'After the meeting, dictate your notes into your phone and paste the transcript into Claude. Ask it to extract crew assignments by trade, today\'s critical tasks, and any unresolved issues into a formatted daily field report you can email to the project owner.',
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
          title: 'Change order pricing & negotiation prep',
          start: '07:00',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review subcontractor change order proposals for owner-directed scope changes. Validate quantities, check unit pricing against bid rates, and prepare negotiation positions.',
          ai_opportunity: {
            description:
              'Paste the sub\'s change order breakdown and your original bid pricing into Claude. Ask it to compare unit rates, flag markup discrepancies, calculate what the fair price should be based on bid rates, and draft a counter-proposal email with specific line-item adjustments.',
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
          title: 'Quality control inspection',
          start: '09:30',
          end: '11:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Inspect completed work for code compliance: rebar spacing and cover before concrete pour, framing tolerances, fire-stopping penetrations, and waterproofing details at grade transitions.',
          ai_opportunity: {
            description:
              'Photograph each inspection point and upload the batch to Claude. Ask it to generate a QC punchlist organized by location and trade, including reference spec section numbers and pass/fail status, ready to distribute to the responsible subcontractors.',
            time_with_ai: '15 min',
            time_saved: 'Save ~40 min on report formatting',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Submittal review & processing',
          start: '13:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Review product submittals from subs (shop drawings, material data sheets, samples) for spec compliance before forwarding to the architect. Log status in the submittal register.',
          ai_opportunity: {
            description:
              'Upload the spec section and the submittal side by side to Claude. Ask it to check each submittal item against spec requirements, flag non-conformances, and draft your reviewer comments noting which items are approved, approved-as-noted, or rejected with reasons.',
            time_with_ai: '40 min',
            time_saved: 'Save ~75 min',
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
          title: 'Safety toolbox talk preparation',
          start: '06:00',
          end: '06:45',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Prepare this week\'s safety toolbox talk topic based on recent near-misses, upcoming high-risk activities (steel erection, confined space entry), or seasonal hazards like heat illness.',
          ai_opportunity: {
            description:
              'Tell Claude the upcoming high-risk activities and any recent incidents on your job. Ask it to generate a 5-minute toolbox talk script with OSHA references, real-world examples, and 3 discussion questions to engage the crew. Print and deliver it at the morning huddle.',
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
          title: 'Subcontractor prequalification review',
          start: '07:00',
          end: '08:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Evaluate prequalification packages from new subcontractors bidding upcoming work. Review EMR ratings, bonding capacity, references, and similar project experience.',
          ai_opportunity: {
            description:
              'Upload multiple prequal packages to Claude and ask it to build a side-by-side comparison matrix scoring each sub on EMR, bonding capacity, years in business, similar project experience, and reference quality. It can flag red flags like rising EMR trends or inadequate insurance limits.',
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
          title: 'Owner progress meeting',
          start: '09:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present monthly progress report to the owner including schedule status, budget update, change order summary, safety metrics, and upcoming milestones. Address owner concerns and requests.',
          ai_opportunity: {
            description:
              'Feed your schedule data, cost report, safety log, and change order log into Claude and ask it to generate a concise executive summary with key metrics, trend charts data, and talking points for the owner meeting. Cuts prep from 2 hours to 30 minutes.',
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
          title: 'Daily field report & photo documentation',
          start: '14:00',
          end: '15:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Write the daily field report documenting weather conditions, crew counts by trade, work performed, deliveries received, visitors, delays, and any incidents. Attach dated field photos.',
          ai_opportunity: {
            description:
              'Dictate your field observations during the day into a voice memo app. Paste the transcript into Claude at the end of the day and ask it to format it into your standard daily report template with weather, manpower, work completed, and issues sections.',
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
      ],
      friday: [
        {
          title: 'Weekly schedule update & recovery plan',
          start: '06:00',
          end: '08:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Update the master schedule with actual progress, recalculate the critical path, identify slippage, and develop recovery strategies like overtime, additional crews, or resequencing to maintain contract milestones.',
          ai_opportunity: {
            description:
              'Export your schedule data (task, planned start/finish, actual start/finish, percent complete) and paste into Claude. Ask it to identify the biggest schedule risks, model two recovery scenarios (overtime vs. added crews), and estimate the cost impact of each so you can present options to the owner.',
            time_with_ai: '30 min',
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
          title: 'Pay application review & processing',
          start: '08:30',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review subcontractor pay applications against schedule of values. Verify percent complete in the field matches billed amounts. Process approved pay apps and prepare the owner billing.',
          ai_opportunity: {
            description:
              'Upload sub pay apps and your schedule of values to Claude. Ask it to cross-reference billed percentages against your field-verified completion, flag discrepancies over 5%, calculate retainage, and draft your cover letter for the owner billing package.',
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
          title: 'Next week lookahead planning',
          start: '10:30',
          end: '12:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Build next week\'s 1-week lookahead schedule with daily task breakdowns by trade, required inspections, material deliveries, and equipment needs. Distribute to all subcontractors by end of day.',
          ai_opportunity: {
            description:
              'Paste your master schedule tasks for the next 2 weeks into Claude. Ask it to break them into daily trade-by-trade assignments, list required inspections and hold points, and format the lookahead as a printable grid your superintendent can post in the field trailer.',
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
          title: 'Contract & specification review for upcoming bid',
          start: '13:00',
          end: '15:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Read through contract documents and specifications for an upcoming project bid. Identify scope gaps, ambiguities, unusual owner requirements, and potential risk items for pricing.',
          ai_opportunity: {
            description:
              'Upload the spec sections to Claude and ask it to extract every obligation, deadline, liquidated damage clause, and unusual requirement into a risk register format. It can flag ambiguous language and suggest clarification questions for the pre-bid RFI period.',
            time_with_ai: '40 min',
            time_saved: 'Save ~75 min',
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
      total_weekly_hours: '52 hrs',
      total_with_ai: '35 hrs',
      time_saved: '17 hrs',
    },
    quick_wins: [
      {
        title: 'Generate daily field reports from voice notes',
        description:
          'Record a 3-minute voice memo walking the site at end of day. Transcribe it and paste into Claude to get a formatted daily report with weather, manpower, work completed, and issues — ready to email in 5 minutes.',
        time_to_implement: '5 min',
        prompt:
          'Here are my field notes from today on [project name]. Weather was [conditions, temp]. Format these into a daily field report with these sections: 1) Weather & site conditions 2) Manpower by trade (list each trade and crew size) 3) Work completed today 4) Material deliveries received 5) Delays or issues 6) Tomorrow\'s planned work. Use a professional tone.',
      },
      {
        title: 'Draft RFIs in 5 minutes instead of 20',
        description:
          'Describe the field conflict to Claude — what sheets, what trades, what the actual condition is versus the drawings — and get a professionally formatted RFI with references, suggested resolution, and schedule impact.',
        time_to_implement: '5 min',
        prompt:
          'I need to draft an RFI for [project name]. The conflict is: [describe issue — e.g., "structural beam on sheet S-301 conflicts with the 8-inch HVAC duct shown on sheet M-201 at grid intersection B-4, ceiling space is only 14 inches"]. Please draft an RFI that includes: 1) Clear description of the conflict 2) Drawing sheet references 3) A suggested resolution 4) Impact on schedule if not resolved within [X] days. Use a professional construction tone.',
      },
      {
        title: 'Auto-compare sub change order pricing to bid rates',
        description:
          'Paste the subcontractor\'s change order breakdown and your original bid tab side by side into Claude. It will flag every unit rate that exceeds the original bid price and calculate what the change should actually cost.',
        time_to_implement: '10 min',
        prompt:
          'Compare these two sets of pricing for [trade name] on [project name]. The first is our original bid tab with agreed unit rates. The second is the sub\'s change order proposal. For each line item: 1) Show the bid rate vs. proposed rate 2) Flag items with more than 10% markup increase 3) Calculate what the fair change order total should be using bid rates 4) Draft a counter-proposal email I can send to the sub.',
      },
      {
        title: 'Extract contract risks from spec documents',
        description:
          'Upload spec sections for a new bid to Claude and get an instant risk register highlighting every obligation, deadline, liquidated damage clause, and unusual requirement — before you even start estimating.',
        time_to_implement: '10 min',
        prompt:
          'I\'m reviewing the specifications for [project name], a [project type, e.g., "4-story medical office building"]. Analyze these spec sections and create a risk register with columns: 1) Spec section & paragraph 2) Requirement or obligation 3) Risk level (high/medium/low) 4) Cost or schedule impact 5) Recommended action (clarify via RFI, include in bid, or exclude). Flag any liquidated damages, unusual insurance requirements, or owner-favorable clauses.',
      },
    ],
  },

  architect: {
    schedule: {
      monday: [
        {
          title: 'Design review & project prioritization',
          start: '08:00',
          end: '09:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review the status of all active projects — schematic design, design development, construction documents — and prioritize the week\'s deliverables against upcoming deadlines and client review dates.',
          ai_opportunity: {
            description:
              'Paste your project list with deadlines, phase, and percent complete into Claude. Ask it to create a prioritized weekly plan that accounts for dependencies, client review windows, and consultant coordination deadlines, then flag anything at risk of missing a submission date.',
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
          title: 'Building code & zoning research',
          start: '09:30',
          end: '11:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Research applicable building codes (IBC, local amendments), zoning setbacks, height limits, FAR calculations, and ADA accessibility requirements for a new mixed-use project in the schematic design phase.',
          ai_opportunity: {
            description:
              'Describe your project (occupancy type, building height, construction type, jurisdiction) to Claude and ask it to outline the key IBC chapters that apply, list required egress calculations, and flag common code issues for your building type. Use it as a starting checklist — always verify against the actual adopted code.',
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
          title: 'Client presentation preparation',
          start: '12:30',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Assemble presentation boards for a schematic design review with the client. Organize floor plans, massing studies, material palettes, and precedent images into a cohesive narrative.',
          ai_opportunity: {
            description:
              'Use Canva\'s AI layout tools to quickly assemble presentation boards from your exported drawings and renders. Paste your design rationale bullet points into Claude and ask it to polish them into concise, client-friendly talking points that connect design decisions to the client\'s stated goals.',
            time_with_ai: '40 min',
            time_saved: 'Save ~75 min',
            difficulty: 'moderate',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Consultant coordination emails',
          start: '15:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Email structural, MEP, and civil engineers with design updates, coordination questions, and requests for background drawings. Follow up on outstanding consultant deliverables.',
          ai_opportunity: {
            description:
              'Draft quick bullet points for each consultant and paste into Claude. Ask it to expand each into a professional coordination email that clearly states what you need, references the correct drawing set, and includes a specific response deadline.',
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
      tuesday: [
        {
          title: 'Design development — floor plan refinement',
          start: '08:00',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Refine floor plans in Revit based on client feedback: adjust unit layouts, corridor widths, elevator lobbies, and mechanical room sizing. Coordinate with structural grid and MEP shaft locations.',
          ai_opportunity: {
            description:
              'When stuck on a layout problem, describe the constraints to Claude (room dimensions, adjacency requirements, code minimums for corridor widths) and ask for 3 alternative arrangements. It won\'t replace your design judgment, but it can suggest configurations you haven\'t considered.',
            time_with_ai: '15 min for layout brainstorm',
            time_saved: 'Save ~30 min of iteration',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Specification writing',
          start: '11:30',
          end: '13:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft project specifications for Division 07 (thermal and moisture protection) and Division 08 (openings). Select products, edit master spec templates, and coordinate with the exterior wall assembly details.',
          ai_opportunity: {
            description:
              'Paste your master spec section into Claude along with the specific products you\'ve selected. Ask it to edit the spec to match your product selections, remove inapplicable paragraphs, fill in performance criteria, and flag any spec language that conflicts with the products you\'ve chosen.',
            time_with_ai: '35 min',
            time_saved: 'Save ~70 min',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Internal design review with team',
          start: '14:00',
          end: '15:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Pin up or screen-share current design progress with the project team. Discuss design intent, review coordination conflicts, assign drawing tasks, and get input from senior designers on facade proportions.',
          ai_opportunity: {
            description:
              'After the pin-up, paste your meeting notes into Claude and ask it to organize them into action items by team member, design decisions made, and open questions requiring client input. Distribute as a formatted recap to keep the team aligned.',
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
          title: 'Product research for exterior cladding',
          start: '15:30',
          end: '17:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Research exterior cladding options: compare cost per square foot, lead times, maintenance requirements, fire ratings, and sustainability certifications for terracotta rainscreen, fiber cement, and metal panels.',
          ai_opportunity: {
            description:
              'Ask Claude to generate a comparison matrix of your shortlisted cladding systems across cost, lead time, fire rating, sustainability credits, maintenance lifecycle, and warranty. It will save you hours of assembling data from multiple manufacturer websites into one decision-support table.',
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
      wednesday: [
        {
          title: 'Client schematic design presentation',
          start: '09:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present schematic design options to the client. Walk through site plan, floor plans, massing model, material palette, and preliminary cost estimate. Capture client feedback and direction.',
          ai_opportunity: {
            description:
              'After the presentation, paste your raw client feedback notes into Claude and ask it to organize the comments by design topic, categorize them as confirmed direction vs. open question vs. potential scope change, and draft a meeting summary email to the client for confirmation.',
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
          title: 'Site visit — construction administration',
          start: '11:00',
          end: '13:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Visit the construction site for a project in CA phase. Review work in place against drawings, check material installations, photograph conditions, and discuss field questions with the contractor.',
          ai_opportunity: {
            description:
              'Take photos during the visit and dictate observations. Paste the transcript and photo descriptions into Claude after returning to the office. Ask it to generate a formatted site visit report with observation number, location, drawing reference, status (conforming/non-conforming), and required action.',
            time_with_ai: '20 min',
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
          title: 'RFI and submittal review',
          start: '14:00',
          end: '16:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review and respond to contractor RFIs requiring design clarification. Review product submittals for conformance with drawings and specs. Log responses in the project management system.',
          ai_opportunity: {
            description:
              'For each RFI, paste the question and the relevant spec section into Claude. Ask it to draft a response that references the correct drawing details and spec paragraphs, suggests a resolution, and notes any cost or schedule implications the contractor should be aware of.',
            time_with_ai: '30 min for 4-5 RFIs',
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
          title: 'Detail development in Revit',
          start: '08:00',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Develop wall section details, window head/sill/jamb conditions, roof parapet details, and foundation waterproofing details in Revit. Ensure assemblies meet thermal performance and moisture management requirements.',
          ai_opportunity: {
            description:
              'When developing a complex assembly (like a curtain wall sill or parapet cap), describe the layers and conditions to Claude and ask it to check your assembly for common failure points: thermal bridging, vapor barrier continuity, drainage path, and differential movement accommodation.',
            time_with_ai: '15 min per detail check',
            time_saved: 'Save ~30 min of research',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Sustainability & energy analysis review',
          start: '11:30',
          end: '13:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review the energy model results from the MEP consultant. Check wall U-values, window-to-wall ratios, and HVAC assumptions against ASHRAE 90.1 and the project\'s LEED credit targets.',
          ai_opportunity: {
            description:
              'Paste the energy model summary data into Claude and ask it to check whether each assembly meets the ASHRAE 90.1 prescriptive path requirements for your climate zone, flag any assemblies that fall short, and suggest upgrades that could earn additional LEED EA credits.',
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
          title: 'Proposal writing for new project',
          start: '14:00',
          end: '16:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a design proposal and fee letter for a prospective client. Include firm qualifications, relevant project experience, design approach, scope of services, schedule, and fee structure.',
          ai_opportunity: {
            description:
              'Paste your firm\'s boilerplate proposal sections and the RFP requirements into Claude. Ask it to tailor the approach section to the specific project type, rewrite the qualifications to emphasize relevant experience, and format the scope/fee matrix. You still write the design vision — AI handles the repetitive structure.',
            time_with_ai: '40 min',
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
          title: 'Timesheet & project billing review',
          start: '16:30',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review staff timesheets for the week. Check hours billed against project budgets, flag projects approaching fee limits, and prepare monthly invoices for projects at billing milestones.',
          ai_opportunity: {
            description:
              'Export timesheet data and project budgets to a spreadsheet and ask Google Gemini in Sheets to calculate burn rate per project, project when each project will hit its fee cap at the current pace, and flag any project where billed hours exceed earned fees.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Google Gemini',
              url: 'https://gemini.google.com',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Drawing set quality check',
          start: '08:00',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review the construction document set for coordination errors: check that plans, sections, and details reference each other correctly, verify dimensions add up, and confirm sheet index and drawing list are current.',
          ai_opportunity: {
            description:
              'Export your drawing list and cross-reference tags to a spreadsheet. Ask Claude to check for orphaned references (details called out on plans that don\'t exist on detail sheets), duplicate drawing numbers, and missing spec section references. Catches errors before they become RFIs.',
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
          title: 'Marketing content — project case study',
          start: '10:30',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a case study for a recently completed project for the firm\'s website and award submissions. Select photography, write project narrative, and list key project data.',
          ai_opportunity: {
            description:
              'Paste your project data (SF, budget, timeline, program, sustainability features) and a few bullet points about design intent into Claude. Ask it to draft a 300-word project narrative in your firm\'s voice, plus a separate 150-word version for award submissions with word count constraints.',
            time_with_ai: '20 min',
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
          title: 'Continuing education & design research',
          start: '13:00',
          end: '14:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Read industry publications, review new products, and research precedent projects for an upcoming healthcare design project. Track AIA continuing education credits.',
          ai_opportunity: {
            description:
              'Ask Claude to summarize current best practices in evidence-based design for your project type (e.g., healthcare, education). It can compile research findings on patient outcomes tied to design decisions like natural light, wayfinding clarity, and noise control — saving hours of literature review.',
            time_with_ai: '25 min',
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
          title: 'Weekly team status update & file cleanup',
          start: '15:00',
          end: '16:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Send weekly project status updates to principal-in-charge. Archive superseded drawing files, organize the project folder, and back up current working files to the server.',
          ai_opportunity: {
            description:
              'Paste the week\'s key accomplishments, issues, and next-week priorities for each project into Claude. Ask it to format them into a concise weekly status report with a consistent structure across all projects — ready to email to the principals.',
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
      total_weekly_hours: '46 hrs',
      total_with_ai: '31 hrs',
      time_saved: '15 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a building code checklist for your project type',
        description:
          'Describe your project (occupancy, height, construction type, jurisdiction) to Claude and get a code research checklist covering egress, accessibility, fire separation, and plumbing fixture counts — in 5 minutes instead of 2 hours.',
        time_to_implement: '5 min',
        prompt:
          'I\'m designing a [building type, e.g., "4-story mixed-use building with ground floor retail and 3 floors of residential apartments"] in [city/state]. Construction type is [e.g., "Type IIIA"]. Under the [year] IBC with [jurisdiction] amendments, please create a code research checklist covering: 1) Allowable height and area calculations 2) Required fire separations between occupancies 3) Egress requirements (exits, travel distance, corridor width) 4) ADA accessibility requirements 5) Plumbing fixture counts per IPC. Flag anything I should verify with the local building department.',
      },
      {
        title: 'Draft RFI responses in minutes',
        description:
          'Paste the contractor\'s RFI question and the relevant spec section into Claude. Get a professionally formatted response with drawing references, spec citations, and clear direction — instead of spending 20 minutes per RFI.',
        time_to_implement: '5 min per RFI',
        prompt:
          'Here is a contractor RFI for [project name]: "[paste RFI question]". The relevant specification section is [paste spec excerpt]. The applicable drawing detail is [describe or reference detail number]. Please draft a response that: 1) Answers the question clearly 2) References the correct drawing and spec sections 3) Notes if this is additional scope or within the contract 4) Flags any schedule impact the contractor should consider.',
      },
      {
        title: 'Compare cladding or finish materials in a decision matrix',
        description:
          'Ask Claude to build a side-by-side comparison of your shortlisted materials across cost, durability, lead time, fire rating, and sustainability — saving hours of manufacturer website research.',
        time_to_implement: '10 min',
        prompt:
          'I\'m selecting [exterior cladding / interior finish / flooring] for a [building type] project. Compare these options: [Option A], [Option B], [Option C]. Create a matrix comparing: 1) Installed cost per SF range 2) Lead time 3) Fire rating (ASTM E84 Class) 4) Maintenance requirements over 20 years 5) LEED credit eligibility (recycled content, regional materials) 6) Warranty terms 7) Common detailing challenges. Recommend the best fit for a [budget level] project with [specific priorities, e.g., "long-term durability and low maintenance"].',
      },
    ],
  },

  'functional-medicine-doctor': {
    schedule: {
      monday: [
        {
          title: 'Morning case review & treatment planning',
          start: '07:30',
          end: '08:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review the day\'s patient charts before appointments: recent lab results (comprehensive metabolic, thyroid panel, DUTCH hormone test, organic acids, stool analysis), previous visit notes, supplement protocols, and lifestyle prescriptions.',
          ai_opportunity: {
            description:
              'Paste the patient\'s lab panel results into Claude and ask it to flag values outside functional (not just conventional) ranges, identify patterns across multiple labs (e.g., cortisol/DHEA ratio from DUTCH mapped against thyroid markers and organic acids), and generate a preliminary treatment consideration list for you to review before the appointment.',
            time_with_ai: '15 min for 3 patients',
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
          title: 'New patient intake — comprehensive history',
          start: '09:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Conduct a 90-minute initial consultation with a new patient. Review their detailed health history timeline, symptom inventory, dietary habits, sleep quality, stress levels, environmental exposures, family history, and current supplements/medications.',
          ai_opportunity: {
            description:
              'After the intake, dictate your clinical impressions and paste the transcript plus the patient\'s completed intake questionnaire into Claude. Ask it to organize the history into a functional medicine timeline (antecedents, triggers, mediators), identify patterns across body systems, and suggest which labs to order first based on the presenting complaints.',
            time_with_ai: '15 min',
            time_saved: 'Save ~35 min on documentation',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Follow-up patient visits',
          start: '11:00',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'See three follow-up patients (30 min each). Review lab results, assess response to treatment protocols, adjust supplement dosages, modify dietary recommendations, and address new symptoms.',
          ai_opportunity: {
            description:
              'Between appointments, quickly paste the patient\'s current protocol and new lab values into Claude and ask it to compare before/after results, highlight improving and worsening markers, and suggest protocol modifications based on the trends. Saves you from flipping between multiple lab reports manually.',
            time_with_ai: '5 min per patient',
            time_saved: 'Save ~30 min total',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Supplement protocol documentation',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Write up detailed supplement and lifestyle protocols for today\'s patients: specific products, dosages, timing (with meals, away from other supplements), expected duration, and contraindication warnings.',
          ai_opportunity: {
            description:
              'List each supplement you\'re prescribing and the clinical rationale, then ask Claude to format a patient-friendly protocol sheet with dosage, timing, whether to take with food, potential interactions between the supplements, and a simple daily schedule that groups compatible supplements together.',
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
      tuesday: [
        {
          title: 'Lab result interpretation deep-dive',
          start: '08:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Spend dedicated time interpreting complex lab panels: correlate GI-MAP stool test findings with organic acids, cross-reference DUTCH hormone metabolites with methylation markers, and map everything onto the patient\'s clinical picture.',
          ai_opportunity: {
            description:
              'Upload the GI-MAP, OAT, and DUTCH results for a patient into Claude and ask it to identify cross-system patterns: e.g., elevated beta-glucuronidase on stool test correlating with estrogen metabolite imbalance on DUTCH, or elevated quinolinic acid on OAT suggesting neuroinflammation linked to gut dysbiosis markers. It gives you a multi-system correlation analysis in minutes.',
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
          title: 'Patient visits — complex cases',
          start: '10:30',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'See complex multi-system patients: autoimmune conditions with gut involvement, mold toxicity with neurological symptoms, or chronic fatigue with adrenal and thyroid dysfunction. Each requires connecting symptoms across multiple body systems.',
          ai_opportunity: {
            description:
              'For each complex case, paste the patient\'s key symptoms and labs into Claude and ask it to generate a differential diagnosis list ranked by likelihood, cross-referencing functional medicine root causes (gut permeability, methylation defects, mitochondrial dysfunction, toxin burden). Helps ensure you\'re not missing a pattern.',
            time_with_ai: '5 min per patient',
            time_saved: 'Save ~25 min total',
            difficulty: 'moderate',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Research review — new protocols & evidence',
          start: '14:00',
          end: '15:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review new research on treatment protocols: berberine vs. metformin for insulin resistance, spore-based probiotics for SIBO, low-dose naltrexone for autoimmune conditions, peptide therapies. Read PubMed abstracts and IFM practitioner forums.',
          ai_opportunity: {
            description:
              'Ask Claude to summarize the current evidence for a specific protocol you\'re considering (e.g., "berberine for insulin resistance — summarize the 5 most cited RCTs, their dosages, duration, outcomes, and limitations"). It can synthesize multiple studies into a clinical decision summary much faster than reading each abstract individually.',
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
          title: 'Chart notes & visit documentation',
          start: '16:00',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Complete visit notes for all patients seen today. Document assessment findings, lab interpretations, treatment plan changes, patient education provided, and follow-up schedule.',
          ai_opportunity: {
            description:
              'Dictate your visit summaries after each patient and batch-process them at the end of the day. Paste all transcripts into Claude and ask it to format each into your standard SOAP note structure with the functional medicine assessment format (antecedents/triggers/mediators, body system review, treatment matrix).',
            time_with_ai: '20 min for all notes',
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
          title: 'Group visit preparation',
          start: '08:00',
          end: '09:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Prepare materials for this week\'s group visit session on gut health: create a presentation covering the gut-immune connection, elimination diet basics, and how to interpret food sensitivity testing results.',
          ai_opportunity: {
            description:
              'Tell Claude your group visit topic and audience (patients currently in a gut healing protocol). Ask it to outline a 45-minute presentation with patient-friendly explanations of the gut-immune axis, create an elimination diet quick-reference handout, and generate discussion questions to engage the group.',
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
          title: 'Group visit — gut health workshop',
          start: '09:30',
          end: '11:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Lead a group visit with 8 patients in the gut restoration program. Present educational content, facilitate Q&A, review individual progress, and adjust protocols as needed. Bill as shared medical appointments.',
          ai_opportunity: {
            description:
              'After the group visit, paste your session notes and patient questions into Claude. Ask it to generate individual follow-up summaries for each patient with their specific action items, and a group session summary email you can send to all participants.',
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
          title: 'Treatment protocol development',
          start: '13:00',
          end: '14:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Develop standardized treatment protocols for common presentations: 5R gut restoration protocol, adrenal recovery protocol, comprehensive detoxification support. Research optimal sequencing, dosages, and monitoring markers.',
          ai_opportunity: {
            description:
              'Describe the clinical protocol you\'re building to Claude (target condition, patient population, treatment phases). Ask it to compile evidence-based supplement dosages, interaction warnings, monitoring lab schedule, and expected timeline for clinical improvement — structured as a reusable clinical protocol document.',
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
          title: 'Patient communication & follow-ups',
          start: '15:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Respond to patient portal messages: questions about supplement timing, reactions to new protocols, diet confusion, and requests for lab order clarifications. Review and sign off on lab results that came in today.',
          ai_opportunity: {
            description:
              'For repetitive patient questions (supplement timing, die-off reactions, food reintroduction steps), maintain a library of template responses in Notion AI. Paste the patient\'s specific question and ask Notion AI to customize the template with their specific supplements and protocol phase.',
            time_with_ai: '15 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so/product/ai',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'New patient intake — mold toxicity case',
          start: '09:00',
          end: '10:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Comprehensive intake for a patient with suspected mold toxicity: review mycotoxin urine test, MARCoNS nasal culture, HLA-DR genetics, visual contrast sensitivity test, and environmental exposure history.',
          ai_opportunity: {
            description:
              'Upload the mycotoxin urine panel, MARCoNS results, and HLA-DR genotype into Claude. Ask it to cross-reference the mycotoxin levels with the HLA susceptibility pattern, flag which mycotoxins are most concerning at the detected levels, and outline the Shoemaker protocol steps in the order they should be implemented for this specific patient.',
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
          title: 'Follow-up visits',
          start: '11:00',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'See four follow-up patients (30 min each): two thyroid optimization cases, one SIBO treatment reassessment, and one autoimmune protocol check-in.',
          ai_opportunity: {
            description:
              'Between patients, quickly paste labs into Claude for a before/after comparison. For the thyroid patients, it can calculate free T3/reverse T3 ratios and flag conversion issues. For SIBO, it can compare breath test values pre and post-treatment.',
            time_with_ai: '3 min per patient',
            time_saved: 'Save ~20 min total',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Content creation for patient education',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a patient education article for the practice blog on the connection between gut health and autoimmunity. Include actionable diet and lifestyle recommendations.',
          ai_opportunity: {
            description:
              'Outline your key clinical points and ask Claude to draft a 1000-word blog post in a warm, evidence-informed but accessible tone. It can incorporate the specific dietary recommendations you want to highlight and include a disclaimer about individual medical advice. You edit for clinical accuracy and voice.',
            time_with_ai: '25 min',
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
          title: 'Practice management & billing review',
          start: '16:00',
          end: '17:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review outstanding invoices, process supplement orders through the dispensary platform, check insurance claim statuses for patients with coverage, and reconcile the month\'s cash-pay collections.',
          ai_opportunity: {
            description:
              'Export your billing data and ask Google Gemini in Sheets to identify overdue invoices, calculate average collection time, flag patients with balances over 90 days, and generate a financial summary showing revenue by service type (initial consults, follow-ups, group visits, supplement sales).',
            time_with_ai: '15 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Google Gemini',
              url: 'https://gemini.google.com',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Complex case review & peer consultation prep',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Prepare a complex case for peer consultation with a functional medicine colleague. Organize all labs, timeline, treatments tried, and current status into a case presentation format.',
          ai_opportunity: {
            description:
              'Paste all of the patient\'s labs, visit notes, and treatment history into Claude and ask it to organize everything into a structured case presentation: chief complaint, timeline of illness, treatments tried with outcomes, current labs with functional ranges flagged, and 3 clinical questions for your peer consultant.',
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
          title: 'Peer case consultation call',
          start: '10:00',
          end: '11:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Bi-weekly call with a functional medicine peer group. Present the prepared case, discuss treatment approaches, share new research findings, and get feedback on challenging patients.',
          ai_opportunity: {
            description:
              'After the call, paste your notes into Claude and ask it to extract the recommended treatment modifications, new testing suggestions, and research papers mentioned by colleagues. Format as an actionable summary you can reference when you see the patient next.',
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
          title: 'Follow-up visits',
          start: '11:30',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'See three follow-up patients before the weekend. Review progress, adjust protocols, and set next lab draw dates.',
          ai_opportunity: {
            description:
              'Use Claude to quickly compare current labs to previous results for each patient, highlighting the trends and flagging markers that moved in the wrong direction despite treatment. Helps you decide protocol adjustments in real-time during the visit.',
            time_with_ai: '3 min per patient',
            time_saved: 'Save ~15 min total',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Week-end documentation & next week prep',
          start: '14:00',
          end: '15:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Complete all outstanding chart notes, prepare lab orders for next week\'s patients, review intake forms from next week\'s new patients, and organize your clinical notes from the week.',
          ai_opportunity: {
            description:
              'Batch all remaining dictated notes through Claude to format into SOAP notes. For next week\'s new patients, paste their intake questionnaires and ask Claude to highlight key red flags, potential root cause patterns, and suggested initial lab panels based on their symptom picture.',
            time_with_ai: '20 min',
            time_saved: 'Save ~40 min',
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
      total_with_ai: '31 hrs',
      time_saved: '13 hrs',
    },
    quick_wins: [
      {
        title: 'Cross-reference complex lab panels in seconds',
        description:
          'Upload a patient\'s GI-MAP, organic acids test, and DUTCH hormone panel to Claude and get a multi-system correlation analysis that identifies patterns across gut, hormone, and metabolic markers — in 5 minutes instead of an hour.',
        time_to_implement: '5 min',
        prompt:
          'I\'m reviewing labs for a [age/sex] patient with [chief complaints]. Here are their results: GI-MAP: [paste key findings]. Organic Acids Test: [paste key findings]. DUTCH Hormone Panel: [paste key findings]. Please: 1) Identify cross-system patterns (e.g., gut markers correlating with hormone imbalances) 2) Flag markers outside functional ranges (not just conventional lab ranges) 3) Rank the findings by clinical priority 4) Suggest which system to treat first based on the functional medicine matrix model. Note: I will apply my own clinical judgment — this is for pattern identification.',
      },
      {
        title: 'Generate patient-friendly supplement protocols',
        description:
          'List the supplements you\'re prescribing with your clinical rationale, and let Claude format a patient-friendly protocol sheet with timing, food requirements, and a simple daily schedule that groups compatible supplements.',
        time_to_implement: '5 min',
        prompt:
          'Create a patient-friendly supplement protocol sheet for a patient starting the following: [List each supplement with dose and clinical rationale]. Please format as: 1) A simple daily schedule grouped by timing (morning empty stomach, with breakfast, midday, with dinner, before bed) 2) Note which supplements should NOT be taken together and why 3) Flag any supplements that may cause initial reactions (die-off, digestive changes) and what to expect 4) Include a "Start slowly" note for [specific supplements] with a ramp-up schedule. Make it clear and non-clinical — this goes directly to the patient.',
      },
      {
        title: 'Summarize research evidence for a treatment protocol',
        description:
          'Ask Claude to synthesize the current evidence for any functional medicine protocol — berberine for insulin resistance, LDN for autoimmunity, spore-based probiotics for SIBO — into a clinical decision summary with dosages, outcomes, and limitations.',
        time_to_implement: '10 min',
        prompt:
          'Summarize the current evidence for using [treatment/supplement] to treat [condition]. Please include: 1) Summary of the 5 most relevant clinical trials (design, sample size, dosage, duration, outcomes) 2) Suggested clinical dosing range based on the literature 3) Expected timeline for clinical improvement 4) Key contraindications and drug interactions 5) Monitoring markers to track response 6) Limitations of the current evidence. Focus on evidence relevant to a functional medicine practice. Note: I will verify citations independently.',
      },
    ],
  },

  'pilates-studio-owner': {
    schedule: {
      monday: [
        {
          title: 'Weekly business review & planning',
          start: '07:00',
          end: '08:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review last week\'s studio metrics: class attendance rates, new client sign-ups, cancellation rate, retail product sales, and instructor utilization. Set priorities for the week and plan marketing pushes for underbooked classes.',
          ai_opportunity: {
            description:
              'Export your booking system data and paste into Claude. Ask it to identify attendance trends by class type and time slot, flag classes consistently under 60% capacity, and suggest schedule adjustments or marketing tactics to fill low-performing slots.',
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
          title: 'Teach — Reformer Fundamentals class',
          start: '09:00',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a 55-minute reformer class for beginners (8 clients max). Focus on foundational alignment, breath work, and basic reformer exercises with proper spring settings and form cues.',
          ai_opportunity: {
            description:
              'Before class, ask Claude to help you plan a class flow that progresses logically through muscle groups, suggests 2-3 modification options for common limitations (tight hip flexors, shoulder impingement), and includes creative transition cues you haven\'t used before.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min on class planning',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Client program design',
          start: '10:30',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Design individualized 8-week programs for three private clients: a post-rehab knee replacement client, a prenatal client at 28 weeks, and a competitive golfer working on rotational mobility and core stability.',
          ai_opportunity: {
            description:
              'Describe each client\'s goals, limitations, and current level to Claude. Ask it to draft an 8-week progressive program outline with exercise selections, sets/reps, spring settings, and weekly progression milestones. You modify based on your hands-on assessment — AI handles the initial structure.',
            time_with_ai: '25 min for 3 programs',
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
          title: 'Social media content creation',
          start: '13:00',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Create social media content for the week: film 2-3 short exercise demo videos, write captions explaining the movement and its benefits, and schedule posts across Instagram and Facebook.',
          ai_opportunity: {
            description:
              'Film the exercise videos yourself, then paste the exercise names and target benefits into Claude. Ask it to write engaging captions with a mix of education, personality, and calls to action. Use Canva to create branded thumbnail images and quote graphics from the caption content.',
            time_with_ai: '30 min',
            time_saved: 'Save ~45 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Teach — Intermediate Mat Pilates',
          start: '17:00',
          end: '18:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a 55-minute mat Pilates class for intermediate clients (12 max). Include challenging abdominal series, side-lying leg work, and back extension sequences with props (magic circle, resistance band).',
          ai_opportunity: {
            description:
              'Ask Claude to suggest a class theme and creative exercise combinations you haven\'t taught recently. Give it your last 4 class plans and ask it to generate a new flow that avoids repetition while hitting all major muscle groups and including prop work.',
            time_with_ai: '10 min',
            time_saved: 'Save ~15 min',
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
          title: 'Teach — Reformer Flow class',
          start: '06:00',
          end: '07:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach the early-morning reformer flow class (8 clients). A faster-paced intermediate class linking exercises with fluid transitions and breath-driven movement sequences.',
          ai_opportunity: {
            description:
              'Give Claude a list of 15-20 reformer exercises you want to include and ask it to sequence them for smooth transitions — minimizing spring changes and position switches. It can suggest transition cues that maintain the flow state.',
            time_with_ai: '8 min',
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
          title: 'Studio scheduling & instructor management',
          start: '08:00',
          end: '09:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Build next month\'s class schedule. Coordinate instructor availability, vacation requests, and sub coverage. Balance class types across the week and ensure peak hours have your strongest instructors.',
          ai_opportunity: {
            description:
              'Paste instructor availability, class types needed, and peak hours into Claude. Ask it to generate an optimized monthly schedule that maximizes instructor utilization, avoids burnout (no instructor teaching more than 5 classes in a day), and ensures coverage for all time slots.',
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
          title: 'New client consultations',
          start: '10:00',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Conduct two 30-minute new client consultations. Review health history questionnaires, assess posture and movement patterns, discuss goals, and recommend a class package or private session plan.',
          ai_opportunity: {
            description:
              'After each consultation, enter the client\'s goals and limitations into Claude and ask it to generate a recommended starting program (group classes vs. privates, frequency, class level) with a personalized welcome email you can customize and send. Saves writing the same onboarding emails from scratch.',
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
          title: 'Email marketing — newsletter draft',
          start: '13:00',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write the bi-weekly studio newsletter: feature a client success story, announce upcoming workshops, share a Pilates tip of the week, and include a booking CTA for classes with open spots.',
          ai_opportunity: {
            description:
              'Give Claude the key content (client story bullet points, workshop details, tip topic, and which classes need filling). Ask it to draft a warm, on-brand newsletter with compelling subject line options, a conversational tone, and clear CTAs. You personalize and add the human touch.',
            time_with_ai: '20 min',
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
          title: 'Teach — Tower & Chair Mixed Apparatus',
          start: '17:00',
          end: '18:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a 55-minute mixed apparatus class rotating clients through tower, wunda chair, and barrel stations. Requires detailed circuit planning to keep all clients engaged with different equipment simultaneously.',
          ai_opportunity: {
            description:
              'Describe your station setup (number of each apparatus, class size) and client level to Claude. Ask it to design a circuit rotation plan with timed stations, exercise sequences for each piece of equipment, and transition instructions — ensuring balanced muscle group work across all stations.',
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
          title: 'Teach — Private sessions block',
          start: '08:00',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Three back-to-back 55-minute private sessions with clients working on specific goals: post-natal core recovery, scoliosis management, and hip replacement pre-hab. Each session is fully customized.',
          ai_opportunity: {
            description:
              'Between sessions, quickly ask Claude for exercise progressions: "My client with scoliosis has mastered the lateral breath exercise. What\'s the next progression?" It can suggest progressions with cueing tips, helping you stay creative across many private clients.',
            time_with_ai: '5 min between sessions',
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
          title: 'Bookkeeping & financial review',
          start: '12:00',
          end: '13:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Reconcile the week\'s transactions in QuickBooks: class package sales, private session revenue, retail sales, instructor payroll, rent, equipment maintenance, and supply costs. Review profit margins by service type.',
          ai_opportunity: {
            description:
              'Export your QuickBooks data and paste into Google Gemini in Sheets. Ask it to calculate profit margin per class type, revenue per instructor, and cost per client acquisition. It can flag expense categories growing faster than revenue and project next month\'s cash flow.',
            time_with_ai: '20 min',
            time_saved: 'Save ~40 min',
            difficulty: 'moderate',
            tool: {
              name: 'Google Gemini',
              url: 'https://gemini.google.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Instructor development — observation & feedback',
          start: '14:00',
          end: '15:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Observe a newer instructor teaching a reformer class. Take notes on cueing clarity, hands-on corrections, class pacing, exercise selection, and client engagement. Provide written and verbal feedback after class.',
          ai_opportunity: {
            description:
              'Type your observation notes into Claude and ask it to organize the feedback into a constructive development plan: strengths to reinforce, specific areas for improvement with actionable suggestions, and a 30-day development goal. It can frame critical feedback in a supportive, growth-oriented tone.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min on feedback writing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Teach — Evening Reformer + Mat Fusion',
          start: '17:30',
          end: '18:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a fusion class combining reformer and mat work. Clients alternate between the two, using the mat for core-intensive work and the reformer for resistance-based exercises.',
          ai_opportunity: {
            description:
              'Ask Claude to design a reformer-to-mat transition sequence that maintains heart rate and flow. Give it the specific exercises you want for each surface and it will sequence them for minimal disruption and maximum training effect.',
            time_with_ai: '8 min',
            time_saved: 'Save ~15 min',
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
          title: 'Marketing strategy & local partnerships',
          start: '08:00',
          end: '09:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Plan marketing initiatives: draft a partnership proposal for a local physical therapy clinic, plan a "bring a friend" promotion, research corporate wellness program opportunities, and brainstorm a workshop series for the next quarter.',
          ai_opportunity: {
            description:
              'Describe each initiative to Claude and ask it to draft a PT clinic partnership proposal (mutual referral structure, co-branded workshop idea), a promotional email sequence for the bring-a-friend campaign, and a workshop series outline with pricing and capacity planning.',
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
          title: 'Teach — Prenatal Pilates',
          start: '10:00',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a specialized prenatal Pilates class (6 clients max). Focus on pelvic floor activation, safe core engagement, hip mobility, and upper back extension. Modify all exercises for different trimesters.',
          ai_opportunity: {
            description:
              'Ask Claude to review your planned class and flag any exercises contraindicated after the first trimester. It can suggest trimester-specific modifications and cueing adjustments to ensure safety while keeping the class challenging for all participants.',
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
          title: 'Client retention outreach',
          start: '12:00',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Reach out to clients who haven\'t booked in 2+ weeks: send personalized re-engagement messages, offer a free class or package incentive, and follow up with clients whose packages are about to expire.',
          ai_opportunity: {
            description:
              'Export your lapsed client list with their last class date and package status. Paste into Claude and ask it to draft personalized re-engagement messages for each client that reference their specific class history and offer a relevant incentive. Batch-personalizing saves enormous time.',
            time_with_ai: '15 min for 10+ messages',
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
          title: 'Equipment maintenance & supply ordering',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Inspect reformer springs, straps, and carriages for wear. Check tower springs and barrel padding. Order replacement springs, cleaning supplies, and retail inventory (grip socks, resistance bands).',
          ai_opportunity: {
            description:
              'Maintain an equipment maintenance log in Notion. Use Notion AI to track spring replacement cycles, predict when each reformer will need servicing based on class frequency, and auto-generate supply orders when inventory drops below your set minimums.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min',
            difficulty: 'easy',
            tool: {
              name: 'Notion AI',
              url: 'https://www.notion.so/product/ai',
              free_tier: true,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Teach — Reformer Fundamentals',
          start: '06:00',
          end: '07:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Early morning beginner reformer class. Focus on footwork progressions, arm work series, and basic core exercises with clear alignment cues for newer clients.',
          ai_opportunity: {
            description:
              'Ask Claude for 3 new cueing phrases for exercises you teach every week (footwork, hundred, long stretch). Fresh cueing keeps your teaching dynamic and helps clients connect with the movement in new ways.',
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
          title: 'Continuing education & workshop planning',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Study for upcoming Pilates Method Alliance continuing education credits. Research new workshop topics (Pilates for runners, desk worker mobility, age-related balance training) and plan curriculum.',
          ai_opportunity: {
            description:
              'Ask Claude to outline a 2-hour workshop curriculum for your chosen topic (e.g., "Pilates for Runners"). It can structure the workshop with warm-up, education component, movement practice, cool-down, and handout content — giving you a framework to customize with your teaching style.',
            time_with_ai: '20 min',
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
          title: 'Review week\'s metrics & plan next week',
          start: '10:00',
          end: '11:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull the week\'s numbers: total classes taught, average attendance, new sign-ups, revenue, client retention rate, and social media engagement. Identify what worked and what needs adjusting.',
          ai_opportunity: {
            description:
              'Paste your weekly metrics into Claude and ask it to compare against the prior 4 weeks, calculate week-over-week trends, identify your best and worst performing class times, and generate a simple dashboard summary you can share with your instructors.',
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
          title: 'Teach — Friday Flow (open level)',
          start: '12:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Teach a mixed-level flow class combining reformer and mat. A popular end-of-week class with loyal regulars. Multi-level cueing to challenge advanced clients while keeping beginners safe.',
          ai_opportunity: {
            description:
              'Give Claude the exercise list and ask it to generate three cueing levels for each exercise (beginner modification, standard, advanced challenge) so you can seamlessly offer options to a mixed-level room without stopping the flow.',
            time_with_ai: '10 min',
            time_saved: 'Save ~15 min',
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
      total_with_ai: '34 hrs',
      time_saved: '13 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a full week of class plans in 15 minutes',
        description:
          'Give Claude the class types you teach this week (reformer beginner, mat intermediate, prenatal, etc.), class size, and any themes you want. Get a complete exercise sequence for each class with transitions, spring settings, and cueing notes.',
        time_to_implement: '15 min',
        prompt:
          'I teach [number] Pilates classes this week. Here are the details for each: 1) [Class type, level, equipment, class size, duration] 2) [Class type, level, equipment, class size, duration] [repeat for each class]. For each class, create a complete plan with: warm-up (5 min), main sequence with exercises listed in order (include spring settings for reformer), cool-down (5 min). Include 1-2 modification options per exercise and one creative transition between each section. Avoid repeating the same exercises across classes this week.',
      },
      {
        title: 'Draft personalized client re-engagement messages',
        description:
          'Export your lapsed client list and let Claude write personalized messages that reference their class history and offer relevant incentives. Send 10 personalized outreach messages in 15 minutes instead of an hour.',
        time_to_implement: '10 min',
        prompt:
          'I need to re-engage clients who haven\'t visited my Pilates studio in 2+ weeks. Here are the clients with their details: [Name, last class date, favorite class type, package status]. For each client, write a warm, personal message (2-3 sentences) that: 1) References their favorite class or something specific about their practice 2) Mentions a reason to come back this week (new class, workshop, or their usual time slot has openings) 3) Includes a soft incentive if their package is expiring. Keep the tone friendly and non-pushy — like a text from a friend.',
      },
      {
        title: 'Build an 8-week client program outline',
        description:
          'Describe a private client\'s goals and limitations to Claude and get a progressive 8-week program with exercise selections, rep ranges, and weekly milestones. Customize from there instead of building from scratch.',
        time_to_implement: '10 min',
        prompt:
          'Design an 8-week Pilates program for a private client: Age: [age], Goal: [e.g., "post-natal core recovery"], Limitations: [e.g., "diastasis recti, mild low back pain"], Current level: [beginner/intermediate], Equipment available: [reformer, tower, mat, chair, barrel]. Create a progressive program with: Weeks 1-2 (foundation), Weeks 3-4 (building), Weeks 5-6 (challenging), Weeks 7-8 (integration). For each phase include: 5-6 key exercises with reps and spring settings, one progression criteria to advance to the next phase, and specific things to monitor for safety.',
      },
      {
        title: 'Create branded social media content with Canva AI',
        description:
          'Film your exercise demos, then use Canva to create branded graphics and Claude to write engaging captions. Batch-create a full week of social content in one sitting.',
        time_to_implement: '15 min',
        prompt:
          'Write 5 Instagram captions for my Pilates studio posts this week. Each post features a different exercise video I\'ve already filmed. The exercises are: [list exercises]. For each caption: 1) Start with a hook (question or bold statement) 2) Explain the benefit of the exercise in 1-2 sentences (no jargon) 3) Include a personal teaching insight or common mistake to avoid 4) End with a CTA to book a class or try it at home 5) Suggest 5-8 relevant hashtags. Studio name: [name]. Tone: knowledgeable but approachable, like a friend who happens to be an expert.',
      },
    ],
  },
};
