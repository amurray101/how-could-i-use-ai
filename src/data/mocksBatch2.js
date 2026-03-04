export const mocksBatch2 = {
  reporter: {
    schedule: {
      monday: [
        {
          title: 'Morning news scan & story pitch prep',
          start: '07:00',
          end: '08:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Scan wire services, competitor outlets, social media trending topics, and tip inbox to identify potential stories. Compile 3-5 pitches for the morning editorial meeting.',
          ai_opportunity: {
            description:
              'Feed overnight wire stories and trending social topics into Claude and ask it to surface underreported angles, identify connections between seemingly unrelated events, and draft concise pitch summaries with potential sources for each.',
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
          title: 'Editorial pitch meeting',
          start: '08:30',
          end: '09:15',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present story pitches to editors and discuss angles, scope, and deadlines. Get assigned stories for the day and coordinate with photographers or videographers if needed.',
          ai_opportunity: {
            description:
              'Before the meeting, ask AI to generate a one-paragraph pitch brief for each story idea that includes a news hook, 2-3 potential sources, and a suggested word count. After the meeting, paste your notes to extract assignments and deadlines.',
            time_with_ai: '5 min prep',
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
          title: 'Background research on city council zoning story',
          start: '09:30',
          end: '11:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull public records on the proposed zoning amendment, review past council meeting minutes, examine campaign finance filings of key council members, and map out who owns affected parcels.',
          ai_opportunity: {
            description:
              'Upload council meeting PDFs and campaign finance filings to Claude. Ask it to summarize voting patterns on similar past issues, flag potential conflicts of interest between donors and affected property owners, and create a timeline of key events.',
            time_with_ai: '45 min',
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
          title: 'Source interviews (phone & in-person)',
          start: '12:00',
          end: '14:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Conduct interviews with city planning director, neighborhood association president, and affected business owners. Record with permission, take detailed notes on key quotes.',
          ai_opportunity: {
            description:
              'Use Otter.ai to auto-transcribe recorded interviews in real time. After each call, ask AI to pull out the strongest direct quotes, flag any factual claims that need verification, and identify follow-up questions you missed.',
            time_with_ai: '10 min post-interview',
            time_saved: 'Save ~45 min of transcription',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write and file zoning story draft',
          start: '14:30',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write 900-word article with inverted pyramid structure. Integrate quotes, data, and context. Self-edit for AP style, accuracy, and libel risk. File to editor by 5pm deadline.',
          ai_opportunity: {
            description:
              'After writing your draft, paste it into Claude and ask it to check for AP style violations, identify any unsupported claims that need attribution, suggest stronger ledes, and flag sentences that could carry libel risk. Use it as a second set of eyes, not a ghostwriter.',
            time_with_ai: '10 min',
            time_saved: 'Save ~25 min of self-editing',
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
          title: 'Fact-check pending story claims',
          start: '07:30',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Verify statistics cited by sources against official databases. Cross-reference dates, dollar amounts, and job titles. Check court records for any pending litigation mentioned in interviews.',
          ai_opportunity: {
            description:
              'Paste each factual claim into Claude and ask it to find the original source or suggest where to verify it. AI can cross-reference census data, BLS statistics, and public databases faster than manual searching. Always verify AI output against primary sources.',
            time_with_ai: '30 min',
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
          title: 'FOIA request drafting',
          start: '09:30',
          end: '10:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Draft Freedom of Information Act requests for police body camera footage and internal emails related to the new downtown development project.',
          ai_opportunity: {
            description:
              'Ask Claude to draft FOIA requests tailored to your state\'s public records law, specifying the exact records, date ranges, and fee waiver justification. AI can reference the specific statutory language that strengthens your request.',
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
          title: 'Cover city council meeting',
          start: '13:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend city council session, live-tweet key votes, capture quotes from council members and public commenters, note procedural details for the writeup.',
          ai_opportunity: {
            description:
              'Run Otter.ai on the meeting audio for a running transcript. Afterward, paste it into Claude and ask for a structured summary: key votes with tallies, notable quotes from public comment, and any items tabled for future meetings.',
            time_with_ai: '15 min post-meeting',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Write breaking news brief from council meeting',
          start: '16:30',
          end: '18:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Turn council meeting notes into a 500-word breaking news article for the website. Focus on the most newsworthy vote and get it published within 90 minutes of the meeting ending.',
          ai_opportunity: {
            description:
              'Paste your raw meeting notes and ask AI to organize them into inverted pyramid structure with the strongest lede first. You rewrite in your voice and add context, but the structural scaffolding saves precious time on deadline.',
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
          title: 'Investigative source development',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review LinkedIn profiles and organizational charts to identify potential whistleblowers or knowledgeable insiders for a long-running investigation into municipal contract irregularities.',
          ai_opportunity: {
            description:
              'Ask Claude to analyze publicly available organizational structures and identify roles most likely to have direct knowledge of procurement processes. AI can also draft cold-outreach messages that are professional and appropriately vague about the investigation.',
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
          title: 'Data analysis of public spending records',
          start: '10:00',
          end: '12:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Clean and analyze a spreadsheet of 3 years of municipal vendor payments looking for patterns — duplicate payments, sole-source contracts above threshold, payments to entities with connections to officials.',
          ai_opportunity: {
            description:
              'Upload the CSV to Claude and ask it to flag duplicate invoice numbers, vendors receiving payments just below competitive bidding thresholds, and any addresses that match public officials\' property records. It can generate charts showing spending trends.',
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
          title: 'Editor feedback meeting on draft feature',
          start: '13:00',
          end: '13:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Review editor\'s tracked changes on a 2,000-word feature. Discuss structural revisions, additional sourcing needed, and publication timeline.',
          ai_opportunity: {
            description:
              'Before the meeting, paste the editor\'s comments into Claude and ask it to categorize feedback by type (structural, sourcing, style, legal) and suggest a revision plan with priorities. This helps you arrive prepared with solutions rather than just hearing problems.',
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
        {
          title: 'Revise and polish feature story',
          start: '14:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Address editor feedback — tighten the narrative arc, add missing context paragraph, replace one weak source with a stronger one, and cut 300 words to hit target length.',
          ai_opportunity: {
            description:
              'After making substantive edits yourself, use AI for a final style pass: check for repetitive sentence structures, cliches, passive voice overuse, and inconsistent tense. AI catches mechanical issues so you can focus on the journalism.',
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
      thursday: [
        {
          title: 'Social media engagement & tip monitoring',
          start: '07:00',
          end: '07:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Respond to reader comments on published stories, monitor tip line emails, and check social media mentions for story leads or corrections needed.',
          ai_opportunity: {
            description:
              'Ask Claude to sort your tip inbox by potential newsworthiness, draft brief professional replies to reader emails, and flag any social media comments that contain verifiable news tips versus general opinions.',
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
          title: 'Court hearing coverage',
          start: '09:00',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend preliminary hearing for a local corruption case. Take detailed notes on testimony, attorney arguments, and judge rulings for a court story.',
          ai_opportunity: {
            description:
              'After the hearing, upload your handwritten notes (photo) or typed notes to Claude and ask it to organize testimony chronologically, identify the strongest quotes, and flag any legal terminology you should define for readers.',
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
          title: 'Write court story',
          start: '12:00',
          end: '14:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write 700-word story covering the hearing, including context on the case history, key testimony, and what comes next in the legal process.',
          ai_opportunity: {
            description:
              'Ask AI to generate a brief case timeline from the docket information you provide, so you can include an accurate chronology sidebar. Also use it to translate legal jargon into plain language for your readers.',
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
          title: 'Expense report & mileage log',
          start: '14:30',
          end: '15:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Submit weekly expense report — parking, mileage to court and council meetings, source lunch receipts. Categorize and attach receipts in the system.',
          ai_opportunity: {
            description:
              'Photograph all receipts and use an AI-powered expense tool to auto-extract amounts, dates, and vendors. Ask it to categorize each by your newsroom\'s expense codes and calculate total mileage from your calendar locations.',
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
          title: 'Weekly editorial planning meeting',
          start: '08:00',
          end: '09:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review the week\'s coverage, discuss what worked and what was missed, and plan next week\'s story calendar. Pitch enterprise and feature ideas for the coming weeks.',
          ai_opportunity: {
            description:
              'Ask Claude to analyze your published stories from the week against competitor coverage to identify gaps. Also have it scan upcoming public meeting agendas, court dockets, and event calendars to generate a list of story opportunities for next week.',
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
          title: 'Enterprise story outlining',
          start: '09:30',
          end: '11:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Outline a longer investigative piece on housing code enforcement disparities. Map out the data you need, sources to interview, and a proposed publication timeline.',
          ai_opportunity: {
            description:
              'Describe your story thesis to Claude and ask it to suggest a reporting roadmap: what public records to request, what data to analyze, who the must-interview sources are by role, and what similar investigations at other outlets found. Use it as a brainstorming partner.',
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
          title: 'Source relationship maintenance',
          start: '11:30',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Check-in calls and coffee meetings with regular sources — a city hall staffer, a local attorney, and a community organizer. No specific story agenda, just relationship building.',
          ai_opportunity: {
            description:
              'Before each check-in, ask AI to pull up recent news involving that source\'s area of expertise so you can ask informed questions. It can also remind you of previous conversation topics from your notes to show continuity.',
            time_with_ai: '5 min per source',
            time_saved: 'Save ~20 min of prep',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'CMS housekeeping & SEO optimization',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Update headlines and meta descriptions for underperforming stories. Add internal links, update tags, and ensure photos have proper captions and credits.',
          ai_opportunity: {
            description:
              'Paste your underperforming headlines into Claude and ask for SEO-optimized alternatives that still meet journalistic standards (accurate, not clickbait). AI can also generate meta descriptions and suggest internal linking opportunities based on your recent stories.',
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
      total_with_ai: '34 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Auto-transcribe your next interview with Otter.ai',
        description:
          'Record your next phone or in-person interview with Otter.ai running. After the call, paste the transcript into Claude and ask it to pull out the top 5 direct quotes and flag any claims that need fact-checking.',
        time_to_implement: '2 min setup',
        prompt:
          'Here is a transcript of my interview with [source name] about [topic]. Please: 1) Pull out the 5 strongest direct quotes 2) Flag any factual claims that need independent verification 3) Identify any follow-up questions I should have asked 4) Note any contradictions with [previous statements/public record]',
      },
      {
        title: 'Draft a FOIA request in under 5 minutes',
        description:
          'Next time you need public records, describe what you want to Claude and it will draft a legally sound FOIA request tailored to your state\'s open records law, complete with fee waiver justification.',
        time_to_implement: '5 min',
        prompt:
          'Draft a FOIA/public records request under [state] open records law for the following records from [agency name]: [describe records needed]. Include: 1) Specific statutory authority 2) Precise date range [start] to [end] 3) Fee waiver request citing journalistic purpose 4) Preferred format (electronic) 5) Deadline reminder per statutory requirements',
      },
      {
        title: 'Speed up data analysis with Claude',
        description:
          'Upload a public spending CSV to Claude and ask it to find patterns — vendors receiving payments just below bidding thresholds, duplicate invoices, or unusual spikes in specific budget categories.',
        time_to_implement: '10 min',
        prompt:
          'I\'m uploading a CSV of [agency name] vendor payments from [year range]. Please: 1) Identify any duplicate invoice numbers or amounts 2) Flag vendors with payments clustered just below $[competitive bidding threshold] 3) Show the top 20 vendors by total payments 4) Identify any significant year-over-year spending increases by category 5) Note any vendors with PO Box addresses only',
      },
    ],
  },

  'venture-capitalist': {
    schedule: {
      monday: [
        {
          title: 'Portfolio company metrics review',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review weekly KPI dashboards from 8 portfolio companies — MRR growth, burn rate, runway, churn, and pipeline metrics. Flag companies trending off-plan for deeper follow-up.',
          ai_opportunity: {
            description:
              'Export portfolio dashboards into a spreadsheet and ask Claude to identify which companies are trending below plan on key metrics, calculate implied runway at current burn, and draft a prioritized watchlist with specific questions to raise in board check-ins.',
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
          title: 'Partner meeting',
          start: '10:00',
          end: '12:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Weekly all-hands with GP partners to review deal pipeline, vote on term sheets, discuss portfolio issues, and allocate follow-on reserves. The most important meeting of the week.',
          ai_opportunity: {
            description:
              'Before the meeting, ask AI to generate a structured brief for each deal on the agenda: company summary, comparable exits in the space, key risk factors, and questions partners should probe. After the meeting, paste notes to extract decisions and action items.',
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
          title: 'Founder pitch meetings (3 back-to-back)',
          start: '13:00',
          end: '16:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Take 3 first-look pitch meetings with seed-stage founders. Evaluate team, market size, product differentiation, and go-to-market strategy. Take notes on each for partner discussion.',
          ai_opportunity: {
            description:
              'After each pitch, dictate your raw impressions into Otter.ai. Then ask Claude to organize your notes into a structured investment memo format: team assessment, market size estimate, competitive landscape, key risks, and a preliminary pass/further-diligence recommendation.',
            time_with_ai: '10 min per deal',
            time_saved: 'Save ~30 min total',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Deal flow inbox triage',
          start: '16:30',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review 25+ inbound pitch decks, warm intros from co-investors, and cold emails from founders. Sort into pass, interesting, and must-meet categories.',
          ai_opportunity: {
            description:
              'Upload pitch deck PDFs to Claude in batches and ask it to extract key data: founding team backgrounds, market size claims, current traction metrics, ask amount, and comparable companies. Get a one-line summary and rating for each to speed your triage.',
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
      tuesday: [
        {
          title: 'Deep due diligence: market analysis',
          start: '08:00',
          end: '10:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Conduct a top-down market sizing analysis for a fintech deal in advanced stages. Review industry reports, estimate TAM/SAM/SOM, and map the competitive landscape with funding history of competitors.',
          ai_opportunity: {
            description:
              'Ask Claude to synthesize publicly available data on the target market: recent funding rounds by competitors (from Crunchbase-style data you provide), regulatory trends, and analyst estimates. Have it build a bottom-up TAM model using assumptions you specify.',
            time_with_ai: '50 min',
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
          title: 'Reference calls on founder',
          start: '11:00',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Call 4 back-channel references on a founder — former co-workers, past investors, and a customer. Ask about integrity, resilience, coachability, and technical depth.',
          ai_opportunity: {
            description:
              'Ask AI to draft tailored reference call question lists based on the specific concerns from your diligence (e.g., if the founder has never scaled past 20 employees, weight questions toward organizational leadership). After calls, have AI summarize themes across all references.',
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
          title: 'Investment memo drafting',
          start: '13:30',
          end: '16:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a 5-page investment memo for the partner meeting covering thesis, market, team, financials, risks, and proposed terms. This document drives the investment decision.',
          ai_opportunity: {
            description:
              'Upload your raw diligence notes, financial model, and reference call summaries to Claude. Ask it to draft a structured first pass of the memo with sections pre-filled. You then rewrite with your own judgment and voice, but the scaffolding saves 2+ hours.',
            time_with_ai: '1 hr',
            time_saved: 'Save ~2 hrs',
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
          title: 'Portfolio company board meeting',
          start: '09:00',
          end: '11:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Attend board meeting for a Series A e-commerce company. Review financials, discuss hiring plan, evaluate pivot options for underperforming product line, and approve next quarter budget.',
          ai_opportunity: {
            description:
              'Before the board meeting, upload the board deck to Claude and ask it to generate a list of pointed questions for each section: financials (where is burn accelerating?), hiring (are roles aligned with OKRs?), product (what does cohort data say?). Arrive with a prepared question list.',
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
          title: 'Sector deep-dive: AI infrastructure landscape',
          start: '11:30',
          end: '13:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Map the current AI infrastructure market — compute providers, model serving platforms, vector databases, and MLOps tools. Identify gaps and potential investment themes.',
          ai_opportunity: {
            description:
              'Ask Claude to create a market map categorizing players by subsector, funding stage, and key differentiators based on information you provide from recent deal flow. Have it identify whitespace where no well-funded startup exists yet.',
            time_with_ai: '25 min',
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
          title: 'LP update email drafting',
          start: '14:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft the quarterly LP update letter covering fund performance, new investments, notable portfolio milestones, and markups/markdowns. Tone must be professional yet transparent.',
          ai_opportunity: {
            description:
              'Feed your portfolio metrics and milestone notes into Claude and ask it to draft the LP letter following your fund\'s standard format. It can calculate aggregate portfolio metrics, format the investment table, and maintain the professional tone LPs expect.',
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
          title: 'Networking dinner prep',
          start: '16:00',
          end: '16:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Research tonight\'s dinner guests — 2 founders, 1 co-investor, 1 potential LP. Review their recent activity, portfolio overlap, and conversation topics to prepare talking points.',
          ai_opportunity: {
            description:
              'Give Claude the names and companies of your dinner guests and ask it to compile a quick dossier: recent press mentions, LinkedIn career moves, shared portfolio connections, and potential conversation starters based on their publicly known interests.',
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
          title: 'Financial model review for active deal',
          start: '08:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Stress-test a founder\'s 3-year financial projection. Adjust growth assumptions, model different churn scenarios, and calculate implied valuations at exit under bear/base/bull cases.',
          ai_opportunity: {
            description:
              'Export the financial model to a clean spreadsheet and ask Claude to run sensitivity analyses: vary growth rate, churn, and ACV assumptions and output a matrix of implied returns at different exit multiples. Saves hours of manual scenario building.',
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
          title: 'Portfolio founder coaching calls',
          start: '10:30',
          end: '12:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Scheduled 1-on-1 calls with 3 portfolio founders. Topics range from Series B fundraising strategy to VP Engineering hiring to navigating a difficult co-founder conversation.',
          ai_opportunity: {
            description:
              'Before each call, ask AI to pull up the company\'s latest metrics and your notes from the last conversation so you have context loaded. After each call, dictate action items and have AI format them into a follow-up email with resources or intros you promised.',
            time_with_ai: '5 min per call',
            time_saved: 'Save ~20 min total',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Term sheet negotiation prep',
          start: '14:00',
          end: '15:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Prepare for a term sheet negotiation with a Series A founder. Model different valuation scenarios, protective provisions, and board composition options.',
          ai_opportunity: {
            description:
              'Ask Claude to generate a comparison table of standard Series A terms vs. your proposed terms vs. the founder\'s ask, highlighting where you\'re above or below market. Have it draft talking points for each negotiation item with precedent from comparable recent deals.',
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
          title: 'Co-investor relationship calls',
          start: '16:00',
          end: '17:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Touch base with 2 co-investors on syndication opportunities, share deal flow, and discuss market trends. These relationships drive access to the best deals.',
          ai_opportunity: {
            description:
              'Ask AI to review your recent deal flow against each co-investor\'s known thesis areas and suggest 2-3 specific deals to share. Having a curated list of relevant deal flow makes you a more valuable syndication partner.',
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
      ],
      friday: [
        {
          title: 'Fund operations & reporting',
          start: '08:00',
          end: '09:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review fund accounting entries, approve capital calls, reconcile management fees, and ensure compliance documentation is current for upcoming audit.',
          ai_opportunity: {
            description:
              'Upload fund accounting reports to Claude and ask it to flag discrepancies between management fee calculations and the LPA terms, identify any capital call notices that are overdue, and generate a compliance checklist for the upcoming audit.',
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
          title: 'Thought leadership content creation',
          start: '10:00',
          end: '11:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a LinkedIn post or short blog reflecting on a market trend, sharing portfolio learnings, or commenting on a recent exit. Content builds deal flow by attracting founders.',
          ai_opportunity: {
            description:
              'Describe your thesis or observation to Claude and ask it to draft 3 different angles for a LinkedIn post — contrarian take, data-driven insight, and founder advice. Pick the one that resonates, rewrite it in your voice, and have AI suggest a hook for the opening line.',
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
          title: 'Pipeline & CRM cleanup',
          start: '12:00',
          end: '13:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Update Affinity or Attio CRM with notes from the week\'s meetings, tag deals by stage and sector, archive passed deals, and update follow-up dates.',
          ai_opportunity: {
            description:
              'Paste your week\'s meeting notes into Claude and ask it to extract structured data for each deal: company name, stage, sector tags, key metrics mentioned, next steps, and follow-up date. Copy-paste directly into your CRM fields.',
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
          title: 'End-of-week deal pipeline prioritization',
          start: '14:00',
          end: '15:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Rank active deals by conviction level, urgency, and fit with fund thesis. Decide which move to next stage, which need more diligence, and which to pass on before Monday partner meeting.',
          ai_opportunity: {
            description:
              'Create a scoring rubric in a spreadsheet (team, market, traction, defensibility, terms) and ask AI to populate scores based on your diligence notes for each deal. It surfaces a forced-ranked list so you can focus your weekend thinking on the top 3.',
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
    },
    summary: {
      total_weekly_hours: '50 hrs',
      total_with_ai: '38 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Auto-summarize pitch decks in seconds',
        description:
          'Upload a pitch deck PDF to Claude and get a structured one-page summary: team, market, traction, ask, and comparable companies. Do this for your entire inbound pile and triage 3x faster.',
        time_to_implement: '2 min per deck',
        prompt:
          'I\'m uploading a pitch deck from [company name]. Please extract and summarize: 1) Team backgrounds and relevant experience 2) Market size claims (TAM/SAM/SOM) and whether they\'re credible 3) Current traction metrics (MRR, users, growth rate) 4) Fundraising ask and proposed use of funds 5) 3 comparable companies and their funding history 6) Top 3 risks I should probe in a first meeting',
      },
      {
        title: 'Generate investment memo scaffolding from notes',
        description:
          'After completing diligence, paste all your raw notes into Claude and ask it to organize them into your memo template. You rewrite with your judgment, but the structure is done.',
        time_to_implement: '10 min',
        prompt:
          'Using my diligence notes below, draft a structured investment memo with these sections: 1) Investment thesis (2 paragraphs) 2) Market opportunity with TAM estimate 3) Team assessment 4) Product & traction analysis 5) Financial model summary 6) Key risks and mitigants 7) Proposed terms and return analysis 8) Recommendation. Notes: [paste all notes]',
      },
      {
        title: 'Prep for any meeting in 5 minutes',
        description:
          'Before any founder call, board meeting, or LP dinner, give Claude the attendee names and context. Get a one-page brief with conversation topics, recent news, and strategic questions.',
        time_to_implement: '5 min',
        prompt:
          'I have a [meeting type] with [names and roles] from [company]. Context: [brief background]. Please prepare: 1) Key talking points based on recent developments 2) 5 strategic questions I should ask 3) Any recent news about them or their company 4) Potential follow-up actions to offer',
      },
      {
        title: 'Run sensitivity analysis on any financial model',
        description:
          'Export a founder\'s projections to CSV and upload to Claude. Get a sensitivity matrix showing returns under different growth and churn scenarios in minutes instead of hours.',
        time_to_implement: '10 min',
        prompt:
          'I\'m uploading a financial projection for [company]. Please: 1) Vary annual revenue growth from [X%] to [Y%] in 5% increments 2) Vary monthly churn from [A%] to [B%] in 0.5% increments 3) Calculate implied ARR at Year 3 for each scenario 4) Apply exit multiples of [8x, 12x, 15x] revenue 5) Show my fund\'s return multiple assuming [investment amount] at [valuation] with [ownership %]',
      },
    ],
  },

  painter: {
    schedule: {
      monday: [
        {
          title: 'Studio setup & palette prep',
          start: '08:00',
          end: '08:45',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Prepare workspace for the week. Mix and organize paint colors, prep canvases with gesso, clean brushes from weekend work, and set up still life arrangements.',
          ai_opportunity: {
            description:
              'Use Claude to calculate exact paint mixing ratios for target colors. Describe the hue you want (e.g., "warm ochre leaning toward raw sienna") and get pigment-by-pigment mixing proportions and suggested brands.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min of trial mixing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Commission work: portrait in progress',
          start: '09:00',
          end: '12:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Continue an oil portrait commission. Today\'s focus is building up skin tones in the face and refining the likeness from reference photos. This is the third of approximately eight sessions for this piece.',
          ai_opportunity: {
            description:
              'Upload your reference photo and work-in-progress photo to Claude and ask it to analyze value structure differences — where your darks need deepening, where edges are too sharp, and where warm vs. cool temperature shifts in the skin tones could improve.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min of self-critiquing',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Gallery submission research',
          start: '13:30',
          end: '15:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Research juried shows and gallery open calls accepting submissions in the next 3 months. Review entry requirements, fees, past accepted work styles, and deadlines.',
          ai_opportunity: {
            description:
              'Ask Claude to help you compile a spreadsheet of open calls from CaFE, Submittable, and gallery websites you provide. For each, have it extract deadline, entry fee, media accepted, and jury composition so you can prioritize which align with your body of work.',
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
          title: 'Write artist statement for exhibition application',
          start: '15:30',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Draft a 300-word artist statement for a gallery submission. Must articulate your conceptual framework, influences, and material process without sounding pretentious or generic.',
          ai_opportunity: {
            description:
              'Describe your work, themes, and process to Claude in plain language and ask it to draft 3 versions of an artist statement — one conceptual, one process-focused, one narrative. Select and edit the one closest to your voice. AI handles the blank-page problem.',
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
      tuesday: [
        {
          title: 'Personal series: new canvas underpainting',
          start: '08:00',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Start a new 36x48 canvas for your landscape series. Block in the composition with a burnt umber wash, establish major value masses, and rough in the horizon line and focal point.',
          ai_opportunity: {
            description:
              'Before starting, upload your compositional sketch to Claude and ask for a critique using classical composition principles: rule of thirds, leading lines, value grouping, and focal point placement. Get suggestions before committing paint to canvas.',
            time_with_ai: '5 min',
            time_saved: 'Save ~15 min of reworking',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Photograph finished works for portfolio',
          start: '13:00',
          end: '14:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Set up lighting and photograph 4 recently completed paintings for your online portfolio, gallery submissions, and print reproductions. Shoot in RAW, manage color accuracy.',
          ai_opportunity: {
            description:
              'Ask Claude for a lighting setup guide specific to photographing oil paintings — how to eliminate glare on varnished surfaces, correct color temperature for accurate reproduction, and recommended camera settings for large format artwork.',
            time_with_ai: '5 min',
            time_saved: 'Save ~20 min of trial and error',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Social media content creation',
          start: '15:00',
          end: '16:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Edit photos of recent work, write captions, and schedule 4-5 Instagram posts for the week. Include process shots, finished pieces, and a studio tour reel.',
          ai_opportunity: {
            description:
              'Upload your artwork photos to Canva and use its AI tools to create cohesive carousel templates. Ask Claude to write engaging captions that tell the story behind each piece, include relevant hashtags, and suggest the best posting times for art audiences.',
            time_with_ai: '25 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'Commission client video call',
          start: '09:00',
          end: '09:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Progress check with portrait client. Share work-in-progress photos, discuss any adjustments to composition or color palette, and confirm timeline for completion.',
          ai_opportunity: {
            description:
              'Before the call, ask AI to draft talking points that translate painting terminology into client-friendly language. After the call, have it summarize agreed-upon changes and draft a follow-up email confirming the revision timeline.',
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
        {
          title: 'Studio painting: commission revisions',
          start: '10:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Address client feedback on the portrait — adjust the background color temperature, refine the eyes, and soften the jawline slightly per the client\'s notes.',
          ai_opportunity: {
            description:
              'Upload the reference photo alongside your current painting state and ask AI to create a side-by-side comparison highlighting specific areas where proportions or values diverge, helping you prioritize which adjustments will have the most impact.',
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
          title: 'Materials sourcing & ordering',
          start: '14:00',
          end: '15:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Order supplies running low — specific pigments, linen canvas rolls, turpenoid, and shipping tubes for sold work. Compare prices across suppliers and factor in bulk discounts.',
          ai_opportunity: {
            description:
              'Give Claude your supply list and ask it to create a price comparison table across major suppliers (Blick, Jerry\'s, Jackson\'s) including bulk pricing tiers, shipping costs, and estimated delivery times. It can flag when buying in bulk saves meaningful money.',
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
          title: 'Bookkeeping & invoice management',
          start: '15:30',
          end: '16:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Send invoices for completed commissions, record supply expenses, track payments received, and update your profit/loss spreadsheet for tax purposes.',
          ai_opportunity: {
            description:
              'Describe your recent transactions to Claude and have it generate properly formatted invoices, categorize expenses by Schedule C line items, and flag any deductible expenses you might be missing (studio rent, mileage to galleries, professional development).',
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
          title: 'Art history study & reference gathering',
          start: '08:00',
          end: '09:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Study color palettes and brushwork of painters relevant to your current series — Sorolla\'s light, Fechin\'s edges, Sargent\'s economy of stroke. Save reference images and take notes.',
          ai_opportunity: {
            description:
              'Ask Claude to explain specific techniques used by master painters: how Sorolla achieved luminous shadows, what Sargent\'s palette was limited to for flesh tones, or how Fechin created lost edges. Get technical breakdowns you can apply in the studio.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min of book research',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Plein air painting session',
          start: '10:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Paint on location at a local park. Set up pochade box, select a scene with strong light/shadow, and complete a 12x16 study in approximately 2.5 hours before the light shifts too much.',
          ai_opportunity: {
            description:
              'Before heading out, check weather and golden hour times with AI. Ask Claude to suggest plein air compositions based on the type of scene (e.g., "strong backlit trees with a stream") — focal point placement, how to simplify the value pattern into 3 groups.',
            time_with_ai: '5 min prep',
            time_saved: 'Save ~10 min on-site',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Website & portfolio update',
          start: '14:30',
          end: '16:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Add new finished works to your portfolio website, update availability on pieces that have sold, write descriptions for new work, and check that all pricing is current.',
          ai_opportunity: {
            description:
              'Ask Claude to write engaging artwork descriptions from the details you provide: dimensions, medium, inspiration, and technique. It can also generate alt text for accessibility and suggest SEO-friendly page titles to help your work appear in search results.',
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
      ],
      friday: [
        {
          title: 'Week review & next week planning',
          start: '08:00',
          end: '08:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review what got painted this week, which commissions are on track, and what needs attention next week. Plan studio schedule around upcoming deadlines and gallery show dates.',
          ai_opportunity: {
            description:
              'Ask Claude to help you build a project timeline working backward from your gallery show deadline. Input all in-progress commissions and personal work, and get a week-by-week schedule that accounts for drying times between oil painting sessions.',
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
          title: 'Studio painting: landscape series continuation',
          start: '09:00',
          end: '12:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Return to the 36x48 landscape canvas. Now that the underpainting is dry, build up middle values in the sky and establish the color temperature relationships between sunlit and shadow masses.',
          ai_opportunity: {
            description:
              'Photograph your current state and ask AI to analyze the color temperature relationships: are your shadows cool enough relative to warm lights? Is the atmospheric perspective convincing? Get objective feedback on what a viewer\'s eye is drawn to first.',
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
          title: 'Email newsletter to collectors',
          start: '13:30',
          end: '14:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Write and send a monthly email to your collector list featuring new available work, upcoming shows, and a behind-the-scenes studio story. Maintain relationships with past buyers.',
          ai_opportunity: {
            description:
              'Describe your new work and upcoming events to Claude and ask it to draft a warm, personal newsletter that balances storytelling with soft sales. Have it suggest subject lines optimized for open rates and structure the email with clear calls to action.',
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
          title: 'Pricing review & sales strategy',
          start: '15:00',
          end: '16:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review current pricing per square inch against comparable artists at similar career stages. Decide if it\'s time for a price increase and plan how to communicate it to galleries.',
          ai_opportunity: {
            description:
              'Provide Claude with your current pricing, career milestones (shows, awards, years of practice), and market comparables. Ask it to analyze whether a price increase is warranted, suggest a percentage increase, and draft a professional email to gallery partners announcing updated pricing.',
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
      total_weekly_hours: '42 hrs',
      total_with_ai: '33 hrs',
      time_saved: '9 hrs',
    },
    quick_wins: [
      {
        title: 'Get AI feedback on your work-in-progress composition',
        description:
          'Photograph your painting in progress and upload it to Claude. Ask for a critique based on classical composition principles — value structure, focal point, and edge quality. Get a second set of eyes without waiting for a critique group.',
        time_to_implement: '3 min',
        prompt:
          'I\'m uploading a work-in-progress [medium] painting ([size]). Please analyze: 1) Is the value structure working — can you squint and see clear light/dark masses? 2) Where does the eye go first, and is that my intended focal point? 3) Are there any tangent lines or awkward intersections? 4) Suggest one compositional improvement that would strengthen the piece.',
      },
      {
        title: 'Draft an artist statement without the agony',
        description:
          'Describe your work and influences in plain language to Claude. Get 3 different drafts of an artist statement — pick the closest one and edit it to sound like you. Eliminates the painful blank-page problem.',
        time_to_implement: '10 min',
        prompt:
          'I\'m a [medium] painter focused on [subject matter]. My influences include [artists]. My process involves [describe process]. The themes I explore are [themes]. Please write 3 versions of a 250-word artist statement: 1) Conceptual/philosophical tone 2) Process/materials-focused 3) Personal narrative style. Avoid artspeak cliches like "interrogating the space" or "liminal."',
      },
      {
        title: 'Generate artwork descriptions for your website',
        description:
          'For each finished painting, give Claude the title, medium, size, and inspiration. Get a polished description plus SEO-optimized alt text. Update your entire portfolio in one sitting.',
        time_to_implement: '2 min per piece',
        prompt:
          'Write a 2-3 sentence description for my painting: Title: [title], Medium: [medium], Size: [dimensions], Subject: [what it depicts], Inspiration: [what inspired it]. Also provide: 1) SEO-friendly alt text for the image 2) 5 relevant search keywords. Keep the tone [warm and personal / gallery-professional / poetic].',
      },
    ],
  },

  'influencer-creator': {
    schedule: {
      monday: [
        {
          title: 'Analytics review & content performance audit',
          start: '08:00',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review weekend engagement metrics across Instagram, TikTok, and YouTube. Track which content formats performed best, analyze audience demographics shifts, and note trending sounds/formats.',
          ai_opportunity: {
            description:
              'Export your analytics data and paste into Claude. Ask it to identify your top-performing content patterns (time posted, format, hook style, length), calculate engagement rate trends week-over-week, and recommend which content types to double down on.',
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
          title: 'Weekly content calendar planning',
          start: '09:30',
          end: '11:00',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Plan 5-7 pieces of content for the week across platforms. Map out which are brand posts, which are organic, and which are series content. Coordinate with any brand deliverable deadlines.',
          ai_opportunity: {
            description:
              'Give Claude your niche, upcoming brand deadlines, and trending topics. Ask it to generate a full week content calendar with post types, platform assignments, caption angles, and hook ideas for each. Edit and personalize rather than starting from scratch.',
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
          title: 'Film 2 short-form videos (Reels/TikTok)',
          start: '11:30',
          end: '14:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Set up ring light, shoot 2 talking-head or lifestyle clips for Instagram Reels and TikTok. Multiple takes for each, experiment with different hooks and pacing. B-roll footage for cutaways.',
          ai_opportunity: {
            description:
              'Before filming, ask Claude to generate 5 hook variations for each video topic — the first 3 seconds determine performance. Also get a shot list with specific B-roll suggestions that will make editing faster and the final product more dynamic.',
            time_with_ai: '10 min',
            time_saved: 'Save ~20 min of filming aimlessly',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Edit and schedule morning content',
          start: '14:30',
          end: '16:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Edit filmed videos in CapCut — trim clips, add captions, select trending audio, add text overlays and transitions. Write captions and schedule posts via Later or Buffer.',
          ai_opportunity: {
            description:
              'Use CapCut\'s AI auto-captions to generate subtitles instantly instead of typing them manually. Ask Claude to write 3 caption options per video, each with different tones (funny, educational, vulnerable), and suggest 20 relevant hashtags ranked by reach vs. competition.',
            time_with_ai: '20 min',
            time_saved: 'Save ~40 min',
            difficulty: 'easy',
            tool: {
              name: 'CapCut',
              url: 'https://www.capcut.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Community engagement: comments & DMs',
          start: '17:00',
          end: '18:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Respond to comments on recent posts, reply to DMs from followers and potential collaborators, engage with content from creators in your niche to build community.',
          ai_opportunity: {
            description:
              'Ask Claude to draft personalized reply templates for common comment types: questions about products, compliments, collaboration inquiries. Customize each with the commenter\'s name and specific reference. You still post manually but skip the blank-text-box paralysis.',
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
          title: 'Trend research & sound scouting',
          start: '08:00',
          end: '09:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Scroll TikTok and Reels to identify emerging trends, viral sounds, and format templates that could be adapted to your niche. Save sounds and bookmark reference videos.',
          ai_opportunity: {
            description:
              'After identifying 3-5 trending formats, describe them to Claude and ask how to adapt each to your niche while keeping it authentic. AI can brainstorm 10 variations of a trending format specific to your audience — much faster than staring at the screen.',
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
          title: 'Brand partnership deliverable: sponsored video',
          start: '09:30',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Film a sponsored integration for a skincare brand. Follow the brief\'s talking points while keeping your authentic voice. Multiple takes, proper product shots, FTC disclosure compliance.',
          ai_opportunity: {
            description:
              'Paste the brand brief into Claude and ask it to write a natural-sounding script that hits all required talking points without feeling like an ad read. Ask for 3 hook options and a CTA that matches your personal style. AI handles compliance language too.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min of scripting',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Brand deal negotiation & contract review',
          start: '14:00',
          end: '15:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Review a new brand partnership proposal — evaluate rate, usage rights, exclusivity period, deliverables, and timeline. Negotiate terms via email with the brand\'s marketing team.',
          ai_opportunity: {
            description:
              'Upload the brand contract to Claude and ask it to flag concerning clauses: perpetual usage rights, overly broad exclusivity, hidden deliverables, and below-market rates for your follower count. Get suggested counter-offer language for each issue.',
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
          title: 'Thumbnail design & A/B testing setup',
          start: '16:00',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Design thumbnails for this week\'s YouTube video. Create 2-3 variations with different expressions, text overlays, and color treatments to test click-through rates.',
          ai_opportunity: {
            description:
              'Use Canva\'s AI-powered design tools to generate thumbnail layouts and background removal. Ask Claude to suggest thumbnail text copy (max 4 words) that creates curiosity gaps, and recommend which facial expression tends to drive the highest CTR in your niche.',
            time_with_ai: '15 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Canva',
              url: 'https://www.canva.com',
              free_tier: true,
            },
          },
        },
      ],
      wednesday: [
        {
          title: 'YouTube long-form video scripting',
          start: '08:00',
          end: '10:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write the script for a 12-15 minute YouTube video. Structure the narrative arc with a hook, problem setup, main content sections, and CTA. Research supporting data points to include.',
          ai_opportunity: {
            description:
              'Describe your video topic and key points to Claude. Ask it to create a structured outline with timestamp estimates, write 5 different hook options optimized for watch time, and suggest where to place pattern interrupts to maintain retention through the middle.',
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
          title: 'Film YouTube video',
          start: '10:30',
          end: '14:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Set up camera, lighting, and audio for the YouTube shoot. Film A-roll (main talking segments) and B-roll (product shots, screen recordings, lifestyle footage). Multiple takes on key sections.',
          ai_opportunity: {
            description:
              'Use your AI-generated shot list to stay organized during filming. Between takes, ask Claude if any of your talking points could be phrased more concisely or memorably. AI serves as a teleprompter brain for when you go off-script.',
            time_with_ai: '5 min between takes',
            time_saved: 'Save ~15 min of re-shoots',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'YouTube video editing',
          start: '14:30',
          end: '18:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Edit the full video in DaVinci Resolve or Premiere — assembly cut, trim dead air, add B-roll cutaways, motion graphics, sound effects, music, color grade, and export.',
          ai_opportunity: {
            description:
              'Use AI transcription tools to auto-generate a text-based edit timeline, making it faster to find the best takes of each section. AI-powered tools like Descript let you edit video by editing text — delete filler words and awkward pauses in seconds.',
            time_with_ai: '30 min on transcription/rough cut',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'Descript',
              url: 'https://www.descript.com',
              free_tier: true,
            },
          },
        },
      ],
      thursday: [
        {
          title: 'Email newsletter writing',
          start: '08:00',
          end: '09:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write your weekly email newsletter for subscribers. Share behind-the-scenes updates, exclusive tips, and promote this week\'s content. The newsletter is key for owning your audience off-platform.',
          ai_opportunity: {
            description:
              'Give Claude your weekly highlights and ask it to draft the newsletter in your voice — personal story hook, 2-3 value-packed tips, and soft content promotions. Have it generate 5 subject line options optimized for open rates. Edit for authenticity.',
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
          title: 'Batch film 3 short-form pieces',
          start: '10:00',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Batch-film 3 short-form videos while setup is ready. Quick outfit changes between clips. Mix of trend adaptations, educational tips, and a day-in-my-life segment.',
          ai_opportunity: {
            description:
              'Before the batch session, ask AI to generate a concise shot sheet for all 3 videos: hook line, key beats, closing CTA, and estimated run time for each. Having this reference printout eliminates decision fatigue between takes and keeps you on track.',
            time_with_ai: '10 min prep',
            time_saved: 'Save ~20 min of winging it',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Edit batch content & schedule posts',
          start: '14:00',
          end: '16:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Edit all 3 short-form videos, write captions, add hashtags, and schedule across TikTok, Instagram, and YouTube Shorts using a scheduling tool.',
          ai_opportunity: {
            description:
              'Use CapCut\'s auto-captions for instant subtitles on all 3 videos. Ask Claude to repurpose one caption into platform-specific versions — shorter and punchier for TikTok, more hashtag-heavy for Instagram, keyword-optimized for YouTube Shorts.',
            time_with_ai: '15 min',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'CapCut',
              url: 'https://www.capcut.com',
              free_tier: true,
            },
          },
        },
        {
          title: 'Invoicing & income tracking',
          start: '16:30',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Send invoices for completed brand deals, track affiliate commission payments, reconcile PayPal and direct deposits, and update your income spreadsheet for quarterly taxes.',
          ai_opportunity: {
            description:
              'Ask Claude to generate a formatted invoice from the deal details (brand name, deliverables completed, rate, payment terms). Also have it estimate your quarterly tax obligation based on your year-to-date creator income and expected deductions.',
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
          title: 'Pitch outreach to new brands',
          start: '08:00',
          end: '09:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Research and pitch 5-10 brands that align with your audience. Write personalized outreach emails with your media kit, recent metrics, and a collaboration proposal.',
          ai_opportunity: {
            description:
              'Give Claude a brand name and their recent marketing campaigns. Ask it to draft a personalized pitch email that references their specific campaigns, proposes a content concept that fits both your audience and their goals, and includes a compelling subject line.',
            time_with_ai: '20 min for all pitches',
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
          title: 'Media kit & rate card update',
          start: '10:00',
          end: '11:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Update your media kit with the latest follower counts, engagement rates, audience demographics, and case studies from recent brand partnerships. Refresh the visual design.',
          ai_opportunity: {
            description:
              'Paste your current stats into Canva and use AI-powered layout suggestions to create a polished media kit. Ask Claude to write punchy one-liners for each case study and calculate your engagement rate benchmarks versus industry averages.',
            time_with_ai: '15 min',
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
          title: 'Content repurposing: YouTube to blog/Pinterest',
          start: '11:30',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Transform this week\'s YouTube video into a blog post and 5 Pinterest pins to maximize content reach across platforms. Pull key quotes for Twitter/X threads.',
          ai_opportunity: {
            description:
              'Upload your YouTube transcript to Claude and ask it to repurpose into: a 600-word SEO blog post, 5 Pinterest pin titles with descriptions, and a Twitter/X thread with the key takeaways. One piece of content becomes 4 platforms of distribution.',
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
          title: 'End-of-week engagement & community building',
          start: '14:00',
          end: '15:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Deep engagement session — respond to all pending DMs, leave thoughtful comments on 20 creators\' posts in your niche, engage with brand partners\' content, and check for collaboration opportunities.',
          ai_opportunity: {
            description:
              'Ask Claude to draft thoughtful, non-generic comment templates for different content types (educational, funny, inspirational) that you can personalize with specific details. Saves time while keeping engagement authentic and meaningful.',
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
      total_weekly_hours: '48 hrs',
      total_with_ai: '35 hrs',
      time_saved: '13 hrs',
    },
    quick_wins: [
      {
        title: 'Generate a full week of content ideas in 10 minutes',
        description:
          'Tell Claude your niche, audience, and any brand deadlines. Get a complete 7-day content calendar with hook ideas, platform assignments, and caption drafts that you simply edit and personalize.',
        time_to_implement: '10 min',
        prompt:
          'I\'m a [niche] creator on [platforms] with [follower count]. My audience is [demographics]. This week I have [brand deliverables]. Generate a 7-day content calendar with: 1) Post type for each day (educational, entertaining, personal, promotional) 2) Platform assignment 3) 3 hook options for each piece 4) Suggested trending formats to adapt 5) Caption draft for each post',
      },
      {
        title: 'Turn one YouTube video into 5 platforms of content',
        description:
          'Upload your YouTube transcript and ask Claude to repurpose it into a blog post, Twitter thread, Instagram carousel script, Pinterest pins, and email newsletter. Create once, distribute everywhere.',
        time_to_implement: '15 min',
        prompt:
          'Here\'s the transcript from my YouTube video about [topic]. Please repurpose into: 1) A 600-word SEO blog post with headers and a meta description 2) A 10-tweet Twitter/X thread with a hook tweet 3) An Instagram carousel script (8-10 slides, one key point per slide) 4) 5 Pinterest pin titles and descriptions 5) A 200-word email newsletter excerpt with a CTA to the video',
      },
      {
        title: 'Review brand contracts for red flags instantly',
        description:
          'Upload any brand partnership agreement to Claude and get a plain-English breakdown of concerning clauses — perpetual usage rights, sneaky exclusivity, and below-market rates.',
        time_to_implement: '5 min',
        prompt:
          'Review this brand partnership contract for a [niche] creator with [follower count]. Flag: 1) Usage rights that extend beyond the campaign period 2) Exclusivity clauses and their duration 3) Deliverables that seem excessive for the rate 4) Payment terms longer than net-30 5) Any clauses that limit my future partnerships. Suggest counter-offer language for each concern.',
      },
      {
        title: 'Write personalized brand pitches 5x faster',
        description:
          'Give Claude the brand name and their recent campaigns. Get a tailored pitch email with a specific content concept, your relevant metrics, and a subject line that gets opened.',
        time_to_implement: '3 min per pitch',
        prompt:
          'Draft a brand partnership pitch email to [brand name] in [industry]. They recently ran a campaign about [campaign details]. My niche is [niche] with [follower count] followers and [engagement rate]% engagement. Propose a specific content concept that aligns their brand message with my audience. Include: 1) Compelling subject line 2) Personal connection to the brand 3) Specific deliverable proposal 4) 1-2 relevant past brand partnership results 5) Clear CTA to schedule a call',
      },
    ],
  },

  'big-tech-employee': {
    schedule: {
      monday: [
        {
          title: 'Sprint planning & ticket grooming',
          start: '09:00',
          end: '10:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Review the sprint backlog with the team. Estimate story points for new tickets, break down large epics into implementable tasks, clarify acceptance criteria with the PM, and commit to the sprint scope.',
          ai_opportunity: {
            description:
              'Before sprint planning, paste ticket descriptions into Claude and ask it to suggest story point estimates based on complexity indicators, identify missing acceptance criteria, and flag potential dependencies between tickets that could cause blockers.',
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
          title: 'Code review: 3 teammate PRs',
          start: '10:30',
          end: '12:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review pull requests from teammates. Check code correctness, test coverage, performance implications, style consistency, and potential edge cases. Leave detailed inline comments and approve or request changes.',
          ai_opportunity: {
            description:
              'Use GitHub Copilot in your editor to help spot potential bugs, suggest missing test cases, and identify performance concerns in the diff. For complex changes, paste the diff into Claude and ask for a security-focused review or to explain unfamiliar patterns.',
            time_with_ai: '50 min',
            time_saved: 'Save ~30 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Feature implementation: API endpoint',
          start: '13:00',
          end: '16:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Implement a new REST API endpoint for the user preferences service. Write the handler, data validation, database queries, error handling, and unit tests. Follow the team\'s coding standards and patterns.',
          ai_opportunity: {
            description:
              'Use GitHub Copilot for inline autocomplete as you code — it generates boilerplate handlers, validation logic, and test scaffolding from your function signatures and comments. For tricky SQL queries or regex patterns, ask Copilot Chat to generate and explain them.',
            time_with_ai: '2.5 hrs (Copilot running throughout)',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Write unit & integration tests',
          start: '16:00',
          end: '17:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write comprehensive tests for the new endpoint — happy path, edge cases, error scenarios, auth failures, and integration tests against a test database. Target 90%+ coverage.',
          ai_opportunity: {
            description:
              'Paste your implementation code into Claude and ask it to generate a comprehensive test suite: happy path, null inputs, boundary values, auth edge cases, and concurrency scenarios. It catches edge cases you might miss and generates repetitive test boilerplate instantly.',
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
      tuesday: [
        {
          title: 'Team standup',
          start: '09:00',
          end: '09:15',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Daily sync — share yesterday\'s progress, today\'s plan, and any blockers. Quick and focused.',
          ai_opportunity: {
            description:
              'Ask AI to generate a concise standup update from your git commits and Jira ticket movements from yesterday. Saves you 5 minutes of remembering what you did and formatting it clearly.',
            time_with_ai: '2 min',
            time_saved: 'Save ~5 min',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Design doc: caching layer proposal',
          start: '09:30',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a technical design document proposing a Redis caching layer for the product catalog service. Cover architecture, cache invalidation strategy, performance projections, failure modes, and migration plan.',
          ai_opportunity: {
            description:
              'Describe your system architecture and the caching problem to Claude. Ask it to draft the design doc skeleton with standard sections (context, proposed solution, alternatives considered, rollback plan). It can also generate failure mode analysis tables and suggest cache invalidation patterns for your specific use case.',
            time_with_ai: '1 hr',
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
          title: '1-on-1 with manager',
          start: '13:00',
          end: '13:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Weekly check-in covering project progress, career growth discussion, any team dynamics issues, and alignment on priorities for promo packet preparation.',
          ai_opportunity: {
            description:
              'Before the 1-on-1, ask Claude to help you articulate your recent impact in terms that map to your company\'s promotion criteria. Paste your recent work and have it frame accomplishments using the STAR method (Situation, Task, Action, Result).',
            time_with_ai: '10 min prep',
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
          title: 'Debug flaky integration test',
          start: '14:00',
          end: '16:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Investigate why a CI integration test fails intermittently. Analyze test logs, check for race conditions, review database state cleanup, and identify the root cause of non-determinism.',
          ai_opportunity: {
            description:
              'Paste the failing test code, error logs, and test setup/teardown into Claude. Ask it to identify common causes of test flakiness: race conditions, shared state, timing dependencies, and resource leaks. It can suggest specific fixes and explain the underlying concurrency issues.',
            time_with_ai: '30 min',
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
          title: 'Oncall handoff prep',
          start: '16:30',
          end: '17:30',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Prepare for oncall rotation starting tomorrow. Review runbooks, check recent incident history, verify alerting thresholds, and ensure you have access to all necessary dashboards.',
          ai_opportunity: {
            description:
              'Paste the recent oncall log entries and incident summaries into Claude. Ask it to identify recurring alert patterns, summarize unresolved issues from the previous rotation, and create a quick-reference cheat sheet of common incident response steps.',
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
      wednesday: [
        {
          title: 'Oncall: morning alert triage',
          start: '08:00',
          end: '09:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Check overnight alerts, investigate any pages that fired, assess severity, and either resolve or escalate. Update the oncall log with actions taken.',
          ai_opportunity: {
            description:
              'Paste alert details and relevant log snippets into Claude for rapid triage. Ask it to correlate alerts with known issues, suggest likely root causes based on error patterns, and draft incident summaries for the oncall log.',
            time_with_ai: '15 min',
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
          title: 'Design doc review meeting',
          start: '10:00',
          end: '11:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Present the caching layer design doc to senior engineers and tech lead for feedback. Defend design choices, address concerns about cache invalidation complexity, and incorporate feedback.',
          ai_opportunity: {
            description:
              'Before the review, ask Claude to play devil\'s advocate: "What would a senior engineer push back on in this design?" Get prepared answers for likely objections about cache invalidation, consistency guarantees, and operational complexity.',
            time_with_ai: '15 min prep',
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
          title: 'Refactor legacy payment processing module',
          start: '11:30',
          end: '14:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Refactor a 1,200-line payment processing module into smaller, testable functions. Extract shared logic, improve error handling, add proper logging, and maintain backward compatibility.',
          ai_opportunity: {
            description:
              'Paste the legacy module into Claude and ask it to suggest a refactoring plan: which functions to extract, shared patterns to abstract, and how to introduce interfaces without breaking existing callers. Copilot helps execute the mechanical refactoring steps.',
            time_with_ai: '2 hrs (Copilot throughout + Claude for strategy)',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Cross-team sync on API migration',
          start: '15:00',
          end: '15:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Coordinate with the platform team on the v1-to-v2 API migration timeline. Align on breaking changes, deprecation schedule, and client team communication plan.',
          ai_opportunity: {
            description:
              'Ask Claude to generate a migration impact analysis: paste both API versions and get a diff of breaking changes, affected endpoints, and suggested communication templates for downstream teams. Arrive at the meeting with a clear impact document.',
            time_with_ai: '15 min prep',
            time_saved: 'Save ~25 min',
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
          title: 'Performance profiling & optimization',
          start: '09:00',
          end: '11:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Profile the product search endpoint that\'s been showing increased p99 latency. Analyze flame graphs, identify hot paths, check database query plans, and implement targeted optimizations.',
          ai_opportunity: {
            description:
              'Paste slow query plans and profiler output into Claude. Ask it to identify the most impactful optimization targets: missing indexes, N+1 query patterns, unnecessary serialization, or memory allocation hot spots. Get specific fix suggestions ranked by expected latency improvement.',
            time_with_ai: '30 min of analysis',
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
          title: 'Peer feedback writing (review cycle)',
          start: '12:00',
          end: '13:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Write peer review feedback for 3 teammates as part of the quarterly review cycle. Provide specific examples of impact, areas of strength, and constructive growth suggestions.',
          ai_opportunity: {
            description:
              'Describe each teammate\'s contributions in bullet points and ask Claude to help structure the feedback using your company\'s review framework. AI can suggest how to phrase constructive feedback diplomatically and ensure you\'re including specific, measurable examples.',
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
          title: 'Feature implementation: cache integration',
          start: '13:30',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Implement the Redis caching layer from the approved design doc. Wire up cache reads/writes, implement TTL-based invalidation, add metrics instrumentation, and write feature flag gating.',
          ai_opportunity: {
            description:
              'Use Copilot for boilerplate Redis client setup, serialization helpers, and metrics instrumentation code. For the cache invalidation logic, ask Claude to review your approach against the design doc and suggest edge cases to handle (thundering herd, stale reads during deploys).',
            time_with_ai: '3 hrs (Copilot throughout)',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
      ],
      friday: [
        {
          title: 'Code review & PR cleanup',
          start: '09:00',
          end: '10:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Address feedback on your open PRs, review 2 more teammate PRs, and clean up any draft PRs that have been sitting. Aim to get everything merged before the weekend.',
          ai_opportunity: {
            description:
              'For your own PRs, paste reviewer comments and your code into Claude to help craft responses and implement suggested changes quickly. For teammate PRs, use Copilot to spot-check test coverage and suggest missing edge case tests.',
            time_with_ai: '40 min',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Documentation update for new features',
          start: '10:30',
          end: '12:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Update internal wiki documentation for the features shipped this sprint. Write API docs for the new endpoint, update architecture diagrams, and add runbook entries for the caching layer.',
          ai_opportunity: {
            description:
              'Paste your code\'s function signatures, types, and inline comments into Claude. Ask it to generate API documentation in your team\'s standard format, including request/response examples, error codes, and curl commands for testing.',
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
          title: 'Sprint retro',
          start: '13:00',
          end: '13:45',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Participate in sprint retrospective. Discuss what went well, what didn\'t, and action items for process improvements. Review velocity trends and sprint goal completion rate.',
          ai_opportunity: {
            description:
              'Before the retro, ask AI to help you articulate process improvements with specific, actionable suggestions rather than vague complaints. After the retro, have it format action items with owners and deadlines from your raw notes.',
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
          title: 'Learning & professional development',
          start: '14:00',
          end: '15:30',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Dedicated learning time — read a technical blog post on distributed systems, watch a conference talk on observability practices, or work through an online course module on system design.',
          ai_opportunity: {
            description:
              'Ask Claude to explain complex concepts from your learning materials in simpler terms, generate practice problems related to the topic, or create flashcards from a technical paper. It can also recommend what to study next based on your career goals.',
            time_with_ai: '15 min of enhanced learning',
            time_saved: 'Save ~20 min of context-switching',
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
        title: 'Generate comprehensive test suites from your code',
        description:
          'Paste any function or module into Claude and get a complete test suite covering happy paths, edge cases, error scenarios, and boundary values. Catches cases you\'d miss and eliminates test-writing tedium.',
        time_to_implement: '5 min',
        prompt:
          'Here is my [language] implementation of [feature]. Generate a comprehensive test suite that covers: 1) Happy path with valid inputs 2) Null/undefined/empty inputs 3) Boundary values (max int, empty string, etc.) 4) Error scenarios and expected exceptions 5) Concurrent access edge cases if applicable. Use [testing framework] and follow [describe any naming conventions].',
      },
      {
        title: 'Draft design docs in half the time',
        description:
          'Describe the problem and your proposed solution to Claude. Get a fully structured design doc with context, alternatives considered, failure modes, and migration plan. You fill in the specifics and judgment calls.',
        time_to_implement: '15 min',
        prompt:
          'I need to write a technical design doc for [feature/system]. Context: [describe the problem and current system]. My proposed solution is [high-level approach]. Please generate a design doc with: 1) Problem statement 2) Proposed solution with architecture diagram description 3) API contracts 4) Data model changes 5) Alternatives considered (suggest 2-3) 6) Failure modes and mitigations 7) Rollout plan with feature flags 8) Success metrics',
      },
      {
        title: 'Explain and fix any error message instantly',
        description:
          'Paste a stack trace or error log into Claude with your code context. Get a plain-English explanation of what went wrong and a specific fix. Dramatically speeds up debugging unfamiliar codebases.',
        time_to_implement: '2 min',
        prompt:
          'I\'m getting this error in my [language/framework] project: [paste error/stack trace]. Here\'s the relevant code: [paste code]. Please: 1) Explain what\'s causing this error in plain English 2) Suggest the most likely fix 3) Explain why this fix works 4) Note if there are any related issues I should check for',
      },
    ],
  },

  'series-a-startup-employee': {
    schedule: {
      monday: [
        {
          title: 'All-hands standup & weekly priorities',
          start: '09:00',
          end: '09:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Whole company standup (12 people). CEO shares metrics and top priorities. Each team lead gives a 2-minute update. Align on the one or two things that matter most this week.',
          ai_opportunity: {
            description:
              'After the standup, paste your notes into Claude and ask it to extract action items per person, flag any conflicting priorities, and draft a Slack summary for the #general channel so everyone has a written record.',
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
          title: 'Customer onboarding calls (2 back-to-back)',
          start: '10:00',
          end: '11:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Walk two new customers through product setup, import their data, configure their workspace, and answer questions. At a startup, engineers do customer onboarding too.',
          ai_opportunity: {
            description:
              'Use Otter.ai to transcribe calls. After each call, ask Claude to extract the customer\'s specific pain points, feature requests they mentioned, and any confusion about the product that suggests a UX improvement. Feed insights directly into the product backlog.',
            time_with_ai: '10 min post-calls',
            time_saved: 'Save ~25 min',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Feature development: build export functionality',
          start: '12:00',
          end: '15:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Build the CSV export feature that 5 customers requested last week. Design the data format, implement the backend logic, build the UI button and progress indicator, and write tests. Ship it today.',
          ai_opportunity: {
            description:
              'Use GitHub Copilot for rapid implementation — it generates CSV serialization logic, progress bar components, and test fixtures from brief comments. For architecture decisions (streaming vs. batch export), ask Claude for a quick tradeoff analysis given your current scale.',
            time_with_ai: '2.5 hrs (Copilot throughout)',
            time_saved: 'Save ~45 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Write customer changelog & release notes',
          start: '15:30',
          end: '16:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a customer-facing changelog entry for the features shipped today. Clear, benefit-focused language that non-technical users can understand. Include screenshots and a Loom walkthrough.',
          ai_opportunity: {
            description:
              'Describe the technical changes to Claude and ask it to translate them into customer-friendly release notes. Have it write 3 versions: a one-liner for the in-app notification, a paragraph for the changelog, and a longer version for the email announcement.',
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
          title: 'Respond to support tickets',
          start: '17:00',
          end: '18:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Clear the support queue — answer technical questions, reproduce reported bugs, and escalate anything that needs a code fix. At a Series A startup, engineers own support too.',
          ai_opportunity: {
            description:
              'Paste customer support messages into Claude and ask it to draft empathetic, technically accurate responses. For bug reports, have it suggest likely causes based on the error description so you can reproduce faster.',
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
          title: 'Investor update metrics prep',
          start: '09:00',
          end: '10:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Pull together this month\'s key metrics for the investor update: MRR, growth rate, churn, CAC, LTV, runway, and new customer logos. CEO needs this by end of day.',
          ai_opportunity: {
            description:
              'Export your Stripe, analytics, and CRM data into a spreadsheet. Ask Claude to calculate MoM growth rates, unit economics, and implied runway at current burn. Have it generate clean charts for the investor deck.',
            time_with_ai: '20 min',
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
          title: 'Product roadmap prioritization session',
          start: '10:30',
          end: '11:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Meet with CEO and head of product to prioritize the next 6 weeks of work. Balance customer requests, tech debt, scalability needs, and features that will close deals in the pipeline.',
          ai_opportunity: {
            description:
              'Before the meeting, ask Claude to help you build a prioritization matrix: paste all feature requests and tech debt items, and have it score each on impact (revenue potential, user count affected) vs. effort (engineering days). Arrive with a data-backed recommendation.',
            time_with_ai: '15 min prep',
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
          title: 'Rapid prototyping: AI feature experiment',
          start: '12:00',
          end: '15:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Build a quick prototype of an AI-powered feature that could differentiate the product. Wire up an LLM API, build a basic UI, and test with sample data. The goal is a demo for tomorrow\'s team review, not production code.',
          ai_opportunity: {
            description:
              'Use Claude to help architect the LLM integration: prompt engineering, output parsing, error handling, and cost estimation. Copilot accelerates the UI scaffolding. For startups, AI tools let you prototype in hours what used to take days.',
            time_with_ai: '3 hrs (Copilot + Claude)',
            time_saved: 'Save ~90 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Sales engineering: join a prospect demo',
          start: '16:00',
          end: '17:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Join the CEO on a sales demo with a potential enterprise customer. Answer technical questions, demo the API, and assess custom integration requirements. Startups need engineers in sales conversations.',
          ai_opportunity: {
            description:
              'Before the call, ask Claude to research the prospect company\'s tech stack (from their job postings and docs) and prepare answers to likely integration questions. After the call, have AI summarize technical requirements into a scoping document.',
            time_with_ai: '10 min prep + 5 min post',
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
          title: 'Production incident response',
          start: '08:30',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'A customer reports that data imports are failing. Investigate production logs, identify the breaking change, hotfix the issue, and communicate status updates to affected customers.',
          ai_opportunity: {
            description:
              'Paste the error logs and recent deploy diff into Claude. Ask it to correlate the error with specific code changes, suggest a fix, and draft a customer communication explaining the issue and resolution timeline. Speed is everything during incidents.',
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
          title: 'Technical debt paydown: database migrations',
          start: '10:30',
          end: '13:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Address the growing technical debt in the database layer. Write migrations to normalize the schema, add proper indexes for slow queries, and update the ORM models to match.',
          ai_opportunity: {
            description:
              'Show Claude your current schema and slow query logs. Ask it to suggest specific indexes, identify normalization opportunities, and generate migration scripts. It can also write the rollback migrations so you have a safety net.',
            time_with_ai: '1 hr (Claude for strategy, Copilot for implementation)',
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
          title: 'Customer success check-in calls (3 accounts)',
          start: '14:00',
          end: '15:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Quick video calls with 3 existing customers to check on adoption, gather feedback, identify upsell opportunities, and reduce churn risk. Take detailed notes on feature requests.',
          ai_opportunity: {
            description:
              'Use Otter.ai to transcribe all 3 calls. Afterward, ask Claude to categorize feedback across all customers: common feature requests (with frequency), churn risk signals, and quotes you can use for marketing. This cross-customer analysis reveals patterns.',
            time_with_ai: '15 min post-calls',
            time_saved: 'Save ~30 min',
            difficulty: 'easy',
            tool: {
              name: 'Otter.ai',
              url: 'https://otter.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Hiring: screen engineering resumes',
          start: '16:00',
          end: '17:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Review 15 engineering applicant resumes. Evaluate for relevant experience, technical fit, startup mentality indicators, and culture alignment. Move top candidates to phone screen.',
          ai_opportunity: {
            description:
              'Paste job requirements and anonymized resume summaries into Claude. Ask it to score candidates on your specific criteria: relevant tech stack experience, startup vs. big-co background, and gaps to probe in interviews. Use AI as a first-pass filter, not a final decision-maker.',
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
          title: 'Customer demo prep & environment setup',
          start: '09:00',
          end: '09:45',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Prepare a demo environment for a high-value prospect meeting this afternoon. Load sample data that mirrors their use case, test all demo flows, and prepare backup screenshots in case of technical issues.',
          ai_opportunity: {
            description:
              'Ask Claude to generate realistic sample data that matches the prospect\'s industry and use case. Have it create a demo script with talking points that map your features to the prospect\'s specific pain points mentioned in earlier discovery calls.',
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
          title: 'Ship feature: webhook notifications',
          start: '10:00',
          end: '13:30',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Build and ship a webhook notification system — customers need real-time event notifications for their integrations. Design payload schema, implement retry logic, build a management UI, and deploy.',
          ai_opportunity: {
            description:
              'Use Copilot for the webhook infrastructure boilerplate: HTTP delivery, exponential backoff retry logic, signature verification, and event serialization. Ask Claude to review your payload schema against webhook best practices (idempotency keys, versioning, event types).',
            time_with_ai: '3 hrs (Copilot throughout)',
            time_saved: 'Save ~60 min',
            difficulty: 'moderate',
            tool: {
              name: 'GitHub Copilot',
              url: 'https://github.com/features/copilot',
              free_tier: false,
            },
          },
        },
        {
          title: 'Enterprise prospect demo & technical Q&A',
          start: '14:00',
          end: '15:00',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Lead the product demo for a Fortune 500 prospect. Walk through their specific use case, answer security and compliance questions, and discuss custom integration requirements.',
          ai_opportunity: {
            description:
              'Prepare a FAQ document by asking Claude to anticipate enterprise buyer concerns: SOC 2 compliance, data residency, SLA guarantees, SSO support, and API rate limits. Have ready answers for the hardest questions before they\'re asked.',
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
          title: 'Write blog post for content marketing',
          start: '15:30',
          end: '17:00',
          category: 'Creative & Content',
          category_index: 2,
          description:
            'Write a technical blog post that positions the company as a thought leader. Topic: a problem your product solves, explained with real examples. This drives inbound leads.',
          ai_opportunity: {
            description:
              'Describe the topic and your key points to Claude. Ask it to draft a blog post outline with SEO keywords, write the first draft, and suggest a compelling title and meta description. You add the authentic examples and company voice, but the structure is done.',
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
      friday: [
        {
          title: 'Fundraising support: data room update',
          start: '09:00',
          end: '10:00',
          category: 'Admin & Operations',
          category_index: 4,
          description:
            'Update the investor data room with latest metrics, product screenshots, architecture overview, and customer testimonials. The CEO is starting Series B conversations and needs current materials.',
          ai_opportunity: {
            description:
              'Ask Claude to help format your metrics into investor-friendly narratives. Paste raw numbers and have it generate compelling data stories: "MRR grew 22% MoM to $180K while maintaining net negative churn of -2%." It converts data into the language investors expect.',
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
          title: 'Infrastructure review & scaling prep',
          start: '10:30',
          end: '12:00',
          category: 'Analysis & Research',
          category_index: 3,
          description:
            'Review AWS costs, identify optimization opportunities, plan capacity for the next growth milestone (10x current load), and update the infrastructure runbook.',
          ai_opportunity: {
            description:
              'Export your AWS Cost Explorer data and paste it into Claude. Ask it to identify the top cost drivers, suggest Reserved Instance opportunities, and model what costs will look like at 10x scale. Get actionable recommendations with estimated monthly savings.',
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
          title: 'Team lunch & culture building',
          start: '12:30',
          end: '13:30',
          category: 'Communication & Meetings',
          category_index: 1,
          description:
            'Casual team lunch — no agenda, just relationship building. At a 12-person startup, team cohesion is a competitive advantage. Share wins from the week and decompress.',
          ai_opportunity: {
            description:
              'No AI needed here. Genuine human connection is the whole point. Put your phone away and be present with your team.',
            time_with_ai: 'N/A',
            time_saved: 'N/A — protect this time',
            difficulty: 'easy',
            tool: {
              name: 'Claude',
              url: 'https://claude.ai',
              free_tier: true,
            },
          },
        },
        {
          title: 'Sprint demo & next week planning',
          start: '14:00',
          end: '15:30',
          category: 'Planning & Strategy',
          category_index: 0,
          description:
            'Demo everything shipped this week to the whole company. Celebrate wins, get feedback from non-engineering team members, and plan next week\'s top priorities. The CEO picks the "ship of the week."',
          ai_opportunity: {
            description:
              'Ask Claude to help you write a concise demo script for each feature: what it does, why it matters, and the customer impact. After the meeting, have AI draft a weekly ship log for your public changelog and investor updates.',
            time_with_ai: '10 min prep + 5 min post',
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
      total_weekly_hours: '50 hrs',
      total_with_ai: '38 hrs',
      time_saved: '12 hrs',
    },
    quick_wins: [
      {
        title: 'Turn customer call transcripts into product insights',
        description:
          'After any customer call, paste the Otter.ai transcript into Claude. Get structured output: feature requests, pain points, churn risk signals, and quotable testimonials. Cross-reference across multiple calls to find patterns.',
        time_to_implement: '5 min per call',
        prompt:
          'Here\'s a transcript of a customer call with [company name, their role]. Please extract: 1) Specific feature requests with priority (critical/nice-to-have) 2) Pain points with our current product 3) Churn risk signals (frustration, mentions of competitors) 4) Positive quotes we could use for marketing (with permission) 5) Integration requirements or technical concerns 6) Suggested follow-up actions for our team',
      },
      {
        title: 'Generate investor-ready metrics narratives',
        description:
          'Paste your raw metrics into Claude and get compelling data narratives that tell the story investors want to hear. Turns spreadsheet numbers into fundraising ammunition.',
        time_to_implement: '5 min',
        prompt:
          'Here are our key metrics for [month]: MRR: $[X], MoM Growth: [Y]%, Churn: [Z]%, CAC: $[A], LTV: $[B], Runway: [C] months, New customers: [D]. Please: 1) Write a 3-sentence investor summary highlighting the strongest metrics 2) Calculate and interpret LTV/CAC ratio 3) Flag any metrics that need explanation or context 4) Suggest how to frame any weak metrics constructively 5) Compare these to typical Series A benchmarks',
      },
      {
        title: 'Draft customer support responses in seconds',
        description:
          'Paste the customer\'s support message into Claude and get a draft response that\'s empathetic, technically accurate, and on-brand. Edit and send. Cuts support response time in half.',
        time_to_implement: '2 min per ticket',
        prompt:
          'A customer wrote this support message: "[paste message]". Our product is [brief description]. Please draft a response that: 1) Acknowledges their frustration empathetically 2) Provides a clear solution or workaround 3) Explains when a permanent fix will ship if this is a known issue 4) Ends with an offer to hop on a call if they need more help. Keep it under 150 words and warm but professional.',
      },
      {
        title: 'Prototype new features 3x faster with AI pair programming',
        description:
          'Describe a feature idea to Claude and get an architecture recommendation, then use Copilot to implement it. For startups where speed is survival, AI pair programming is a superpower.',
        time_to_implement: '15 min for architecture, ongoing for implementation',
        prompt:
          'I need to build [feature description] for our [type of product]. Our tech stack is [stack]. Constraints: [time, scale, budget]. Please: 1) Recommend an architecture approach with tradeoffs 2) Suggest which third-party services to use vs. build 3) Outline the implementation in order of priority 4) Identify the riskiest technical unknown and how to de-risk it 5) Estimate engineering days for an MVP vs. production-ready version',
      },
    ],
  },
};
