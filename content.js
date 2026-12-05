/* Instructional content and stable backend field contract. */
window.CURRICULUM={
  "titles": [
    "Research My Future Life",
    "Build My Monthly Budget",
    "Make My Budget Work",
    "Become a Smarter Consumer",
    "Stress-Test My Financial Life"
  ],
  "days": [
    [
      {
        "id": "home",
        "title": "Start here",
        "intro": "<p><strong>Each day is a different graded assignment.</strong> Today: research an actual home, grocery shop for two weeks, and investigate a used car. Choose a city where you might live after school; you can change your mind as you learn. Don't sign in, contact sellers, apply, buy anything, or enter real personal details.</p><p><strong>Units 8/9 Insurance &amp; Taxes test:</strong> next class. Use the separate review posted by your teacher after completing today's research.</p><div class=\"flow\"><span>🏠 Find a home</span><span>🛒 Shop for food</span><span>🚗 Investigate a car</span><span>📝 Review &amp; PDF</span></div><p>Work at your own pace. Aim for about 20 minutes housing, 35 minutes groceries, 35 minutes car research, and time to submit. If you cannot finish, submit your current work and follow your teacher's instructions for finishing next class. Later days open only when your teacher releases them.</p><p><strong>Remember in five years:</strong> compare total cost, use take-home pay, protect yourself with independent research, prepare for irregular expenses, and leave room for saving.</p>",
        "fields": []
      },
      {
        "id": "housing",
        "title": "Find my home",
        "intro": "<div class=\"notice\"><strong>Returning to update research?</strong> Recalculate and record your rent share after changing rent or roommates. When you return to Day 2, use <strong>Update from Day 1 research</strong> above the monthly budget table. Your earlier changes do not automatically replace the budget.</div><p>Pick a city and find a real rental listing: <a href=\"https://www.apartments.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Apartments.com</a> · <a href=\"https://www.zillow.com/rent/\" target=\"_blank\" rel=\"noopener noreferrer\">Zillow Rentals</a> · <a href=\"https://www.realtor.com/rentals\" target=\"_blank\" rel=\"noopener noreferrer\">Realtor.com Rentals</a>. Use a plausible home for yourself and any roommates. Copy the listing link, not a search page. Note prices and the date; if a site is blocked, use another site or ask your teacher for a sample.</p><p><strong>Example:</strong> a $1,800 two-bedroom rental shared equally by two people costs $900 each, before utilities. A roommate could save you money, but a joint lease may make you responsible for more than your share if the roommate stops paying.</p><p><strong>Colorado pet rules:</strong> for ordinary pets, the monthly pet-rent cap is the greater of $35 or 1.5% of the full monthly rent; the extra refundable pet deposit is capped at $300. Example: $3,000 rent × 1.5% = $45. Other states have different rules. <a href=\"https://lawhelpcolorado.org/articles/pets-rental-homes\" target=\"_blank\" rel=\"noopener noreferrer\">Colorado Legal Services guidance</a> · <a href=\"https://law.justia.com/codes/colorado/title-38/tenants-and-landlords/article-12/part-1/section-38-12-106/\" target=\"_blank\" rel=\"noopener noreferrer\">C.R.S. § 38-12-106 (2025)</a>. Assistance animals have separate legal protections.</p>",
        "fields": [
          {
            "id": "city",
            "label": "City and state",
            "type": "text",
            "hint": "Example: Aurora, Colorado; use your selected city for all research.",
            "optional": false
          },
          {
            "id": "housingType",
            "label": "Housing type",
            "type": "select",
            "options": [
              "Apartment",
              "Duplex",
              "Townhouse",
              "House",
              "Room rental",
              "Other"
            ],
            "hint": "",
            "optional": false
          },
          {
            "id": "listingUrl",
            "label": "Direct rental listing URL",
            "type": "text",
            "hint": "Copy the complete link to a real listing.",
            "optional": false
          },
          {
            "id": "rent",
            "label": "Full advertised monthly rent ($)",
            "type": "number",
            "hint": "Not your share.",
            "optional": false
          },
          {
            "id": "bedrooms",
            "label": "Bedrooms",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "bathrooms",
            "label": "Bathrooms",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "size",
            "label": "Size (square feet)",
            "type": "text",
            "hint": "If not listed, enter unknown.",
            "optional": false
          },
          {
            "id": "amenities",
            "label": "What does this home provide?",
            "type": "textarea",
            "hint": "Describe appliances, laundry, parking, storage, location, features and pet policy. Note what is missing or unclear.",
            "frames": [
              "The listing provides…",
              "A feature that affects my costs or daily life is… because…"
            ],
            "optional": false
          },
          {
            "id": "roommates",
            "label": "Number of roommates (not counting you)",
            "type": "number",
            "hint": "0 means living alone. Use a whole number.",
            "optional": false
          },
          {
            "id": "rentShare",
            "label": "Your monthly rent share ($)",
            "type": "computed",
            "hint": "Record the equal-split calculation, or enter your justified actual share."
          },
          {
            "id": "includedUtilities",
            "label": "Utilities or services included in rent",
            "type": "text",
            "hint": "List what the landlord includes; write none or unknown if appropriate.",
            "optional": false
          },
          {
            "id": "housingCosts",
            "label": "Monthly housing expenses",
            "type": "table",
            "hint": "Research the bill or use a labeled planning estimate. If included in rent, record $0 additional. Your share cannot exceed the whole bill. If unknown, note the uncertainty in the source notes; use a reasonable provisional estimate rather than pretending it is zero."
          },
          {
            "id": "housingSources",
            "label": "Utility estimates and sources (optional)",
            "type": "textarea",
            "hint": "List URLs/date, what was included, and assumptions. No account setup.",
            "frames": [
              "My estimate for… comes from…",
              "Because the listing does not specify…, I used…"
            ],
            "optional": true
          },
          {
            "id": "moveInCosts",
            "label": "One-time move-in cash",
            "type": "table",
            "hint": "Record your share of first rent, deposit, application and pet fees, setup, moving and other startup items. Use $0 only if not applicable; estimates should be noted. First rent is a cash timing cost, not an extra recurring rent."
          },
          {
            "id": "petPlan",
            "label": "Will you have a pet?",
            "type": "select",
            "options": [
              "Yes",
              "No",
              "Possibly"
            ],
            "hint": "",
            "optional": false
          },
          {
            "id": "petCosts",
            "label": "Monthly pet costs",
            "type": "table",
            "hint": "If no pet, explicitly enter 0 for these rows. For Colorado, compare the property's full pet rent with the legal limit before splitting it. Budget for food and vet expenses too."
          },
          {
            "id": "housingReason",
            "label": "Why do you like this particular property?",
            "type": "textarea",
            "hint": "Use two specific features or aspects of location.",
            "frames": [
              "I like this property because…",
              "The feature… is worth… to me because…"
            ],
            "optional": false
          },
          {
            "id": "roommateReason",
            "label": "Why live alone or with roommates?",
            "type": "textarea",
            "hint": "Explain the financial and nonfinancial reasons for your choice.",
            "frames": [
              "I chose… because…",
              "Compared with the alternative, this decision changes my costs and…"
            ],
            "optional": false
          },
          {
            "id": "housingTradeoff",
            "label": "What is one disadvantage or risk, and how could you manage it?",
            "type": "textarea",
            "hint": "Consider commute, privacy, lease obligations, upfront cash or utility uncertainty.",
            "frames": [
              "One downside is…",
              "I could reduce the risk of… by…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "food",
        "title": "Feed myself for two weeks",
        "intro": "<div class=\"notice\"><strong>Returning to update research?</strong> After editing food or household costs, go to the Day 2 budget and choose <strong>Update from Day 1 research</strong> to bring in the latest amounts.</div><p>Think about what you typically eat, not an idealized diet. Plan seven days, repeat or adapt them in week two. Count portions and leftovers so your groceries cover both weeks, including weekends. No need to buy or sign in.</p><p>Use <a href=\"https://www.walmart.com/cp/food/976759\" target=\"_blank\" rel=\"noopener noreferrer\">Walmart Grocery</a> · <a href=\"https://www.kingsoopers.com/\" target=\"_blank\" rel=\"noopener noreferrer\">King Soopers</a> · <a href=\"https://www.target.com/c/grocery/-/N-5xt1a\" target=\"_blank\" rel=\"noopener noreferrer\">Target Grocery</a> or another grocery site in your chosen city. Select a store or ZIP for the city, not your home address. Record real package sizes and prices. Don't assume coupons or membership prices unless you explain eligibility.</p><p><strong>Worked example:</strong> two 16-ounce bags of rice at $2.40 each cost $4.80. A recurring two-week bill of $150 averages $150 × 26 ÷ 12 = $325 a month (not $300). Pantry/cleaning supplies may last much longer: a $12 detergent lasting 3 months costs $4 per month on average.</p><p>Eating well is not a moral judgment. Consider taste, cost, time, variety and convenience. Compare fresh, frozen, canned and prepared food. Can you make a change you would actually keep?</p>",
        "fields": [
          {
            "id": "eatingHabits",
            "label": "What I usually eat",
            "type": "table",
            "hint": "Use short food names or phrases. Include drinks and snacks."
          },
          {
            "id": "mealPlan",
            "label": "Plan a week; repeat/adapt for two weeks",
            "type": "table",
            "hint": "Use short meal names. Note leftovers and meals out. Meals out go in restaurant costs, not the grocery cart."
          },
          {
            "id": "storeLocation",
            "label": "Store and city/ZIP used for prices",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "storeUrl",
            "label": "Store website or cart/list link",
            "type": "text",
            "hint": "Use a public link only. Don't sign in or share account details.",
            "optional": false
          },
          {
            "id": "groceryRows",
            "label": "Two-week grocery cart",
            "type": "table",
            "hint": "At least 12 researched line items; add more as needed. Quantity means number of packages, not portions. Include all items for your meals, snacks and drinks, and realistic quantities. Do not include household supplies here. Add applicable grocery taxes to an extra row if relevant."
          },
          {
            "id": "householdRows",
            "label": "Often-forgotten household supplies",
            "type": "table",
            "hint": "Research actual package prices, then estimate how many months each will last (0.5 = two weeks). Enter 0 and 1 month for items you don't use. These are ongoing costs, not two-week food purchases."
          },
          {
            "id": "mealSource",
            "label": "Meal and restaurant sources (optional)",
            "type": "textarea",
            "hint": "Record restaurant / menu link and meal, date, and how you estimated cooking cost or delivery fees.",
            "frames": [
              "I compared… using…",
              "My delivery estimate includes… but may vary because…"
            ],
            "optional": true
          },
          {
            "id": "restaurantComparison",
            "label": "Compare the same type of meal at home, pickup and delivery",
            "type": "table",
            "hint": "Choose a real meal you enjoy (for example, a chicken burrito). Compare the same type of meal three ways. Use menu prices and delivery estimates without checkout. Enter 0 for fees that do not apply. For home cooking, price only the portions used.",
            "before": "<div class=\"notice\"><strong>Worked example — one chicken burrito (illustrative prices, not live quotes)</strong><div class=\"scroll\"><table><thead><tr><th>Method</th><th>Meal</th><th>Tax</th><th>Delivery fee</th><th>Service fee</th><th>Tip</th><th>Total</th></tr></thead><tbody><tr><th>Cook at home</th><td>$3.50</td><td>$0.20</td><td>$0</td><td>$0</td><td>$0</td><td>$3.70</td></tr><tr><th>Pickup</th><td>$10.00</td><td>$0.80</td><td>$0</td><td>$0</td><td>$0</td><td>$10.80</td></tr><tr><th>Delivery</th><td>$11.00</td><td>$0.88</td><td>$2.99</td><td>$1.50</td><td>$3.00</td><td>$19.37</td></tr></tbody></table></div><p>Home cost: tortilla $0.30 + chicken $1.70 + rice/beans $0.75 + cheese/salsa $0.75 = $3.50 before illustrative tax. Delivery costs $8.57 more than pickup in this example. Actual taxes and fees vary. Now research your own meal, using <a href=\"https://www.doordash.com/\" target=\"_blank\" rel=\"noopener noreferrer\">DoorDash</a> or <a href=\"https://www.ubereats.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Uber Eats</a> for publicly visible prices if available; estimate unavailable fees and label them.</p></div>"
          },
          {
            "id": "diningFrequency",
            "label": "How many out-to-eat or delivery meals do you plan on per month? — Out to eat / pickup",
            "type": "number",
            "hint": "Include dine-in and pickup; do not include delivered meals here. Enter 0 if none. The calculator uses your pickup meal total as a planning estimate.",
            "optional": false
          },
          {
            "id": "deliveryFrequency",
            "label": "How many of your meals will be delivered each month?",
            "type": "number",
            "hint": "Enter delivery meals separately (0 if none). Example: 4 restaurant/pickup meals and 2 deliveries = 6 meals out per month. Your estimated monthly restaurant and delivery budget will appear below.",
            "optional": false
          },
          {
            "id": "foodReflection",
            "label": "How well does your plan balance cost, nutrition, convenience and foods you enjoy?",
            "type": "textarea",
            "hint": "Use your own list. Identify one change you would actually consider.",
            "frames": [
              "My food plan balances… by…",
              "One realistic change is… because it would affect…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "car",
        "title": "Research a used car",
        "intro": "<div class=\"notice\"><strong>Changed your car choice or asking price?</strong> Review and update your out-the-door estimate and assumptions. Recheck the financing section before importing updated costs into Day 2.</div><p>Even if you plan to use transit, learn how to buy a used car. Find a real listing using <a href=\"https://www.cars.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Cars.com</a> · <a href=\"https://www.autotrader.com/\" target=\"_blank\" rel=\"noopener noreferrer\">AutoTrader</a> · <a href=\"https://www.cargurus.com/\" target=\"_blank\" rel=\"noopener noreferrer\">CarGurus</a>. Choose a car you might plausibly buy, not a dream car you cannot afford. You will test affordability next class.</p><div class=\"flow\"><span>1. Compare model</span><span>2. Value the car</span><span>3. Check this vehicle</span><span>4. Inspect &amp; negotiate</span></div><p>Use <a href=\"https://www.edmunds.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Edmunds</a> or <a href=\"https://repairpal.com/reliability\" target=\"_blank\" rel=\"noopener noreferrer\">RepairPal</a> for model reliability and <a href=\"https://www.kbb.com/used-cars/\" target=\"_blank\" rel=\"noopener noreferrer\">Kelley Blue Book used-car values</a> or <a href=\"https://www.edmunds.com/appraisal/\" target=\"_blank\" rel=\"noopener noreferrer\">Edmunds appraisal</a> for an appraised value (an estimate of what the car is worth). Compare similar year, trim, mileage, condition and location; trade-in value is not dealer retail value. Owner reviews are useful evidence, not guarantees.</p><p>Check <a href=\"https://www.carfax.com/\" target=\"_blank\" rel=\"noopener noreferrer\">CARFAX</a> or the listing's free history report for accidents, title status, ownership and service history. If no free report, say unavailable and explain what you would request. Use <a href=\"https://www.nhtsa.gov/recalls\" target=\"_blank\" rel=\"noopener noreferrer\">NHTSA recall lookup</a> by VIN if listed or year/make/model otherwise; model-level results do not prove the specific vehicle has an open recall. Never buy a report for this activity.</p><p><strong>Before buying:</strong> review maintenance records; confirm title and odometer; test-drive with a responsible adult; have an independent mechanic inspect the car (a report doesn't show its current condition). Ask for the written out-the-door price with taxes and mandatory fees. Check the dealer's Buyers Guide for warranty or as-is status; decline optional add-ons you don't want. Get loan preapproval from a bank or credit union and compare APR, term and total cost. Never send money or sign under pressure. See <a href=\"https://consumer.ftc.gov/articles/buying-used-car-dealer\" target=\"_blank\" rel=\"noopener noreferrer\">FTC used-car guide</a>.</p>",
        "fields": [
          {
            "id": "carUrl",
            "label": "Direct vehicle listing URL",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "carYearMakeModelTrim",
            "label": "Year, make, model and trim",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "mileage",
            "label": "Odometer mileage",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "askingPrice",
            "label": "Asking price ($)",
            "type": "number",
            "hint": "The price the seller advertises before taxes and required fees.",
            "optional": false
          },
          {
            "id": "sellerType",
            "label": "Seller type",
            "type": "select",
            "options": [
              "Dealer",
              "Private seller",
              "Other / unclear"
            ],
            "hint": "",
            "optional": false
          },
          {
            "id": "carFeatures",
            "label": "What features and condition details matter?",
            "type": "textarea",
            "hint": "Consider safety, cargo, fuel economy, age and visible condition.",
            "frames": [
              "This vehicle has…",
              "The feature or condition detail… matters because…"
            ],
            "optional": false
          },
          {
            "id": "carReason",
            "label": "Why did you select it?",
            "type": "textarea",
            "hint": "Use the listing, not only the brand.",
            "frames": [
              "I chose this vehicle because…",
              "Compared with another option, this car offers…"
            ],
            "optional": false
          },
          {
            "id": "reliabilitySource",
            "label": "Reliability source URL (Edmunds, RepairPal, etc.)",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "reliabilityFinding",
            "label": "What did you learn about this model's reliability?",
            "type": "textarea",
            "hint": "Name a concrete finding, possible concern or repair issue. If unavailable, state what you checked.",
            "frames": [
              "The research suggests…",
              "A potential cost or reliability concern is… based on…"
            ],
            "optional": false
          },
          {
            "id": "valueSource",
            "label": "Appraised value source link",
            "type": "text",
            "hint": "",
            "optional": false,
            "before": "<p>Open <a href=\"https://www.kbb.com/used-cars/\" target=\"_blank\" rel=\"noopener noreferrer\">Kelley Blue Book — used-car prices</a> or <a href=\"https://www.edmunds.com/appraisal/\" target=\"_blank\" rel=\"noopener noreferrer\">Edmunds — appraisal tool</a>. Enter year, make, model, trim, mileage, condition and city/ZIP. Use the dealer retail / fair purchase price for a dealer listing, or private-party value for a private seller. Do not use the trade-in value. If given a range, use its midpoint. Record the result link (or tool link if the result has no shareable URL).</p>"
          },
          {
            "id": "marketValue",
            "label": "Appraised value ($)",
            "type": "number",
            "hint": "The estimated purchase value, not the asking price. Example: $9,000–$11,000 → midpoint $10,000.",
            "optional": false
          },
          {
            "id": "valueComparison",
            "label": "Compare the asking price and appraised value.",
            "type": "textarea",
            "hint": "Example: asking price $12,000, appraised value $10,000. The asking price is $2,000 higher. Explain whether the difference is justified by mileage, condition or other evidence.",
            "frames": [
              "The asking price is… compared with…",
              "The difference of $… suggests… although…"
            ],
            "optional": false
          },
          {
            "id": "historyFinding",
            "label": "What does the CARFAX report tell you?",
            "type": "textarea",
            "hint": "Report what the listing/CARFAX actually shows, or unavailable and what you would ask for. Do not infer a clean history from no data.",
            "frames": [
              "The history report shows… / was unavailable…",
              "Before agreeing to buy I would verify… because…"
            ],
            "optional": false,
            "before": "<div class=\"notice\"><strong>What is a CARFAX report?</strong> A vehicle-history report uses the VIN (vehicle identification number) to summarize reported events in that specific car's past. Look for accidents, title problems (salvage or flood damage), mileage inconsistencies, previous owners and service records. A clean report does not prove the vehicle has never been damaged: not every event is reported. Use a free report linked in the listing or visit <a href=\"https://www.carfax.com/\" target=\"_blank\" rel=\"noopener noreferrer\">CARFAX</a>. If unavailable, do not pay for one; explain what you would request before buying.</div>"
          },
          {
            "id": "recallFinding",
            "label": "Recall research and source",
            "type": "textarea",
            "hint": "State whether you used VIN or model, what was found, and what remains unknown.",
            "frames": [
              "I searched… and found…",
              "This evidence does / does not establish… because…"
            ],
            "optional": false
          },
          {
            "id": "inspectionPlan",
            "label": "Research a mechanic inspection: what would it cost, and why is it worth considering?",
            "type": "textarea",
            "hint": "Include the researched inspection cost or range, shop/source URL, one problem it could uncover, and what you would do if the seller refuses an independent inspection. This is a one-time shopping expense, not a recurring loan payment.",
            "frames": [
              "An independent inspection would cost about $… according to… and could uncover…",
              "If the mechanic found… or the seller refused an inspection, I would… because…"
            ],
            "optional": false,
            "before": "<div class=\"notice\"><strong>A pre-purchase inspection looks at the car today.</strong> A mechanic you choose (not the seller's mechanic) may spot worn brakes or tires, oil leaks, rust or flood damage, suspension problems, engine or transmission issues and diagnostic warning codes. These can mean expensive repairs even if the history report is clean. Ask for a written report and repair estimates. Use them to negotiate, request repairs or walk away. Search online for “pre-purchase used car inspection cost” plus your chosen city. Find a shop's public price or a published estimate, record the amount/range and source link; don't call, book or pay. <a href=\"https://consumer.ftc.gov/articles/buying-used-car-dealer\" target=\"_blank\" rel=\"noopener noreferrer\">FTC guidance on used-car inspections</a>. Example (fictional): a $150 inspection reveals $1,200 in needed repairs. The inspection could help you avoid that cost or negotiate a better price.</div>"
          },
          {
            "id": "outTheDoorEstimate",
            "label": "Estimated out-the-door price ($)",
            "type": "number",
            "hint": "Click Calculate estimate from asking price, or enter a better documented estimate. The result is automatically used on the financing page.",
            "optional": false,
            "before": "<div class=\"notice\"><strong>Calculate the out-the-door price BEFORE financing.</strong> The asking price is not the final purchase price. Add applicable sales tax, title/initial registration and required dealer fees. For this classroom estimate, use 8% of the asking price for tax and $500 for combined required fees (fictional planning assumptions, not actual tax or fees). Example: $10,000 asking price + $800 tax + $500 fees = <strong>$11,300 out-the-door price</strong>. If you have a real itemized estimate, use that instead. Optional add-ons only if you choose them. An inspection paid separately is a separate upfront expense. Do not subtract your down payment yet.</div>"
          },
          {
            "id": "feeNotes",
            "label": "Price estimate assumptions",
            "type": "textarea",
            "hint": "The classroom formula fills this explanation automatically. If you use a different amount, explain the tax, required fees and assumptions here.",
            "frames": [
              "My out-the-door estimate includes…",
              "This is provisional because…"
            ],
            "optional": true
          }
        ]
      },
      {
        "id": "finance",
        "title": "Finance and own the car",
        "intro": "<div class=\"notice\"><strong>Returning to update transportation research?</strong> Recalculate loan comparisons and record monthly car costs as needed. Use <strong>Update from Day 1 research</strong> in Day 2 to bring in the new costs.</div><p><strong>Your out-the-door price and assumptions carry forward from Research a used car.</strong> Review them below. No need to enter them again. If you want to change the price, return to the car research section.</p><p>Choose a down payment you could realistically save; this is a one-time cash cost. The amount borrowed = out-the-door price − down payment. Compare four illustrative APR scenarios at 60 months and three loan lengths at your selected APR. Lower payment is not necessarily cheaper overall. No rates are promised.</p><p>Gas example: 1,000 miles ÷ 28 MPG × $3.00 = $107.14 a month. Use <a href=\"https://www.fueleconomy.gov/\" target=\"_blank\" rel=\"noopener noreferrer\">FuelEconomy.gov</a> for the model and <a href=\"https://gasprices.aaa.com/\" target=\"_blank\" rel=\"noopener noreferrer\">AAA gas prices</a> or a local public price source. Use a realistic commute and travel estimate, not an address.</p><p><strong>Choose one simulated Colorado young-adult auto insurance quote.</strong> These are fictional classroom prices, not actual offers. All three have liability limits of 100/300/100 ($100,000 bodily injury per person, $300,000 per accident, $100,000 property damage per accident). Liability pays for covered harm you cause to others; it does not repair your own car.</p><div style=\"overflow-x:auto\"><table><thead><tr><th>Coverage / event</th><th>A: Liability only<br>$165/mo ($1,980/yr)</th><th>B: Liability + collision<br>$315/mo ($3,780/yr)</th><th>C: Liability + collision + comprehensive<br>$405/mo ($4,860/yr)</th></tr></thead><tbody><tr><th>Damage you cause to others</th><td>Covered*</td><td>Covered*</td><td>Covered*</td></tr><tr><th>Damage to your car in an at-fault crash or hitting a tree</th><td>Not covered</td><td>$1,000 deductible</td><td>$1,000 deductible</td></tr><tr><th>Hail, theft, vandalism, fire, or hitting an animal</th><td>Not covered</td><td>Not covered</td><td>$500 deductible</td></tr><tr><th>Mechanical wear (e.g. worn-out transmission)</th><td>Not covered</td><td>Not covered</td><td>Not covered</td></tr></tbody></table></div><p>*Assumes covered claims within policy limits, subject to deductibles, exclusions and actual policy terms. Other coverages (e.g. uninsured motorist or medical payments) are not modeled. A financed vehicle typically requires both collision and comprehensive; choose C for this exercise if you finance the car. A cash buyer can compare all three.</p><p><strong>Colorado example:</strong> A hailstorm causes $3,000 of covered damage to your own car. With A or B, you would pay the entire $3,000 yourself. With C, you would generally pay the $500 comprehensive deductible, assuming the repair is covered and within the vehicle's insured value. If you cause a crash with $4,000 damage to your car, A leaves you paying $4,000; B or C generally leaves you paying the $1,000 collision deductible. Premiums are separate. Comprehensive is not a mechanical warranty, and “full coverage” does not cover every loss.</p><p>Option C costs $90/month ($1,080/year) more than B. Is saving that money worth accepting hail and theft risk? Enter your selected monthly premium below; it carries forward to the budget. Classroom planning estimates: $75/month routine maintenance, $75/month separate unexpected repair reserve; research registration for your state or use a labeled $200/year placeholder. Avoid counting the initial registration fee again for the same period.</p>",
        "fields": [
          {
            "id": "downPayment",
            "label": "Down payment ($)",
            "type": "number",
            "hint": "0 to out-the-door price; no invented money without a plan.",
            "optional": false
          },
          {
            "id": "loanComparison",
            "label": "Compare APRs (60 months)",
            "type": "table",
            "hint": "Do not type into the result cells. Click Calculate all APR scenarios below. The calculator fills the table and records the results automatically using your out-the-door price and down payment. Compare the four rates at a fixed 60-month term."
          },
          {
            "id": "financeChoice",
            "label": "Financing scenario for your budget",
            "type": "select",
            "options": [
              "4% / 36 months",
              "4% / 60 months",
              "4% / 72 months",
              "7% / 36 months",
              "7% / 60 months",
              "7% / 72 months",
              "12% / 36 months",
              "12% / 60 months",
              "12% / 72 months",
              "18% / 36 months",
              "18% / 60 months",
              "18% / 72 months"
            ],
            "hint": "Choose an APR and term for your budget. The selected loan summary below shows your payment, amount borrowed, interest and total paid automatically. If buying with cash, enter the full out-the-door price as your down payment.",
            "optional": false
          },
          {
            "id": "termComparison",
            "label": "Compare terms at your selected APR",
            "type": "table",
            "hint": "After selecting an APR and term, click Calculate all loan terms. The read-only table fills automatically. Compare 36, 60 and 72 months at the APR you selected. Longer terms typically lower the payment but increase total interest."
          },
          {
            "id": "mpg",
            "label": "Estimated combined miles per gallon (MPG)",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "monthlyMiles",
            "label": "Expected miles driven per month",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "gasPrice",
            "label": "Gas price per gallon ($)",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "insuranceEstimate",
            "label": "Choose simulated monthly auto insurance premium ($)",
            "type": "number",
            "hint": "Enter 165 for A, 315 for B, or 405 for C. Choose C if financing; actual lender terms may vary. Your selection carries forward to the budget.",
            "optional": false
          },
          {
            "id": "maintenanceEstimate",
            "label": "Monthly routine maintenance ($)",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "repairReserve",
            "label": "Monthly repair reserve ($)",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "registrationEstimate",
            "label": "Annual registration / renewal ($)",
            "type": "number",
            "hint": "The budget converts this to a monthly amount.",
            "optional": false
          },
          {
            "id": "parkingEstimate",
            "label": "Monthly work parking / tolls ($)",
            "type": "number",
            "hint": "Do not count home parking twice; enter 0 if none.",
            "optional": false
          },
          {
            "id": "carCost",
            "label": "Total estimated monthly car ownership cost ($)",
            "type": "computed",
            "hint": "Record loan payment + insurance + gas + maintenance + repair reserve + annual registration ÷ 12 + work parking."
          },
          {
            "id": "transportChoice",
            "label": "Transportation choice for my final budget",
            "type": "select",
            "options": [
              "This car",
              "Public transit / other non-car option",
              "Undecided — use car for now"
            ],
            "hint": "Everyone completes the car investigation. Non-car option can use transit cost instead in Day 2.",
            "optional": false
          },
          {
            "id": "carReflection",
            "label": "What do the loan comparisons and ownership costs tell you?",
            "type": "textarea",
            "hint": "Use two numbers from your financing/ownership calculations. Also explain which insurance option you chose, what damage to your own vehicle is not covered (if any in these examples), and why accepting or paying to transfer that risk makes sense. Consider hail, theft and lender requirements.",
            "frames": [
              "My monthly payment is… but owning the car costs…; I chose policy… because…",
              "Compared with… my financing choice changes…; my insurance choice leaves me responsible for… and makes sense because…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "quiz",
        "title": "Check my understanding",
        "intro": "<p>Answer all five before clicking <strong>Check quiz</strong>. You'll see feedback after your attempt. Completion counts answered questions; accuracy is reported separately. If you revise, the saved score reflects your current answers. This is a formative check, not the unit test.</p>",
        "fields": [
          {
            "id": "q1",
            "label": "Which income amount should you use to plan monthly cash expenses?",
            "type": "quiz",
            "options": [
              "Annual salary before deductions",
              "Monthly take-home pay",
              "Employer's total benefit cost",
              "The maximum credit limit"
            ],
            "key": "B",
            "feedback": "Take-home pay is what remains after payroll deductions."
          },
          {
            "id": "q2",
            "label": "A rental advertises $1,200/month, but utilities and required fees are separate. What belongs in your housing budget?",
            "type": "quiz",
            "options": [
              "Only the $1,200 rent",
              "Rent and the refundable deposit every month",
              "Rent plus only optional furniture purchases",
              "Rent plus tenant-paid utilities, required fees and renters insurance"
            ],
            "key": "D",
            "feedback": "Monthly housing includes rent and the recurring costs you pay."
          },
          {
            "id": "q3",
            "label": "A repeating two-week grocery plan costs $150. Which calculation gives its average monthly cost?",
            "type": "quiz",
            "options": [
              "$150 × 26 ÷ 12",
              "$150 × 12 ÷ 26",
              "$150 ÷ 2",
              "$150 × 52"
            ],
            "key": "A",
            "feedback": "There are about 26 two-week shopping periods per year."
          },
          {
            "id": "q4",
            "label": "A dealer shows you a vehicle-history report with no reported accidents. What is a sensible next step?",
            "type": "quiz",
            "options": [
              "Assume the car has no mechanical problems",
              "Skip the inspection if the model has good reviews",
              "Arrange an independent mechanical inspection",
              "Offer the dealer the listed price immediately"
            ],
            "key": "C",
            "feedback": "History reports can miss damage or mechanical problems. Inspect the specific car."
          },
          {
            "id": "q5",
            "label": "A dealership asks only what monthly payment you can afford. What should you compare first?",
            "type": "quiz",
            "options": [
              "The largest loan the dealer offers",
              "Written out-the-door price and total loan cost",
              "The number of months with no down payment",
              "The dealership's advertised payment alone"
            ],
            "key": "B",
            "feedback": "Compare the price, financing terms and total cost instead of focusing only on payment."
          }
        ]
      },
      {
        "id": "extension",
        "title": "Optional extensions",
        "intro": "<p>Finished? Choose a meaningful extension: compare a second property, price the same grocery products at another store, or compare another used car. Alternatively, work on the separate Units 8/9 review. Extensions do not count toward your completion grade.</p>",
        "fields": [
          {
            "id": "extensionWork",
            "label": "Optional comparison findings",
            "type": "textarea",
            "hint": "Include source links and numbers.",
            "frames": [
              "I compared… and found…",
              "The alternative changes… because…"
            ],
            "optional": true
          }
        ]
      }
    ],
    [
      {
        "id": "income",
        "title": "What comes into my account?",
        "intro": "<div class=\"notice\"><strong>Record your paycheck:</strong> If gross pay or deduction assumptions change, use the paycheck calculator's recording button again, or Calculate and record for take-home pay. Check the new take-home figure before reviewing your budget.</div><p><strong>Friday: 45 minutes.</strong> Spend about 10 minutes on your paycheck, 20 minutes importing and finishing the budget, and 10 minutes checking results and submitting (after a 5-minute opening discussion). Do not try to fix a deficit today: that is Day 3.</p><p>Use your Units 6/7 career research or a realistic entry-level posting in your chosen city. <a href=\"https://www.bls.gov/ooh/\" target=\"_blank\" rel=\"noopener noreferrer\">BLS Occupational Outlook Handbook</a> describes occupations and median pay, which is not necessarily starting pay. Record a source and monthly gross pay: annual salary ÷ 12, or hourly wage × expected weekly hours × 52 ÷ 12. For a $20 hourly job at 40 hours/week, monthly gross pay is about $3,466.67. Never enter personal tax or account information.</p><p>Gross pay is before deductions; take-home pay is what actually reaches your account. Use the classroom paycheck calculator below, or documented estimates from a fictional paycheck. The calculator is an illustration, not a tax return or an exact withholding calculation. The flat income-tax assumptions are editable planning estimates, not statutory rates. For ordinary covered employee wages within the Social Security wage limit, employee Social Security is generally 6.2% and Medicare 1.45%; this simple model assumes wages within the limit and ignores additional Medicare tax and pre-tax adjustments. <a href=\"https://www.irs.gov/taxtopics/tc751\" target=\"_blank\" rel=\"noopener noreferrer\">IRS payroll tax information</a> · <a href=\"https://www.irs.gov/individuals/tax-withholding-estimator\" target=\"_blank\" rel=\"noopener noreferrer\">IRS withholding information</a>. Do not enter real personal details into any calculator.</p><p>Example: $4,000 gross − $320 illustrative federal income tax − $120 illustrative state income tax − $248 Social Security − $58 Medicare − $150 health premium − $120 retirement = $2,984 take-home pay. Do not count payroll-deducted health premiums or retirement contributions again in the monthly budget.</p>",
        "fields": [
          {
            "id": "career",
            "label": "Career and city / entry-level job",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "incomeSource",
            "label": "Source URL / teacher-provided paycheck and date",
            "type": "text",
            "hint": "",
            "optional": false
          },
          {
            "id": "grossIncome",
            "label": "Monthly gross pay ($)",
            "type": "number",
            "hint": "",
            "optional": false
          },
          {
            "id": "payrollDeductions",
            "label": "Monthly total payroll deductions ($)",
            "type": "number",
            "hint": "Use the calculator to record total deductions and take-home pay together. If using a documented fictional paycheck, enter total deductions directly and record the details in income assumptions.",
            "optional": false
          },
          {
            "id": "takeHomeIncome",
            "label": "Monthly take-home pay ($)",
            "type": "computed",
            "hint": "The paycheck calculator records this automatically; otherwise click Calculate and record. Review gross minus deductions."
          },
          {
            "id": "incomeNotes",
            "label": "Income assumptions (optional)",
            "type": "textarea",
            "hint": "Calculator assumptions and deduction breakdown are recorded here. You may add details about hours, wages, benefit estimates or a fictional paycheck.",
            "frames": [
              "I estimated gross pay by…",
              "My take-home figure depends on…"
            ],
            "optional": true
          }
        ]
      },
      {
        "id": "budget",
        "title": "Build a complete monthly budget",
        "intro": "<p><strong>Import Day 1 research first.</strong> Review the imported amounts, then fill the remaining rows. An amount of $0 is appropriate only if the expense does not apply, is included elsewhere, or is already deducted from pay. Choose the source/basis for every row. Do not double count. Keep your original lifestyle choices today, even if the result is a deficit.</p><p>For speed, use the illustrative monthly planning amounts below when you lack research. These are fictional starting assumptions, not current quotes; adjust for your city and situation. The suggested-estimates button fills only blank amounts in selected categories, never replaces researched amounts. No automatic zeros for obligations or debts.</p><div class=\"scroll\"><table><thead><tr><th>Expense</th><th>Classroom estimate / guidance</th></tr></thead><tbody><tr><td>Phone</td><td>$50; <a href=\"https://www.visible.com/plans\" target=\"_blank\" rel=\"noopener noreferrer\">example plan research</a></td></tr><tr><td>Medical / prescriptions</td><td>$50 beyond insurance premiums; adjust for needs</td></tr><tr><td>Clothing / personal services</td><td>$40 / $30</td></tr><tr><td>Hobbies / subscriptions / entertainment</td><td>$25 / $20 / $60</td></tr><tr><td>Gifts and travel / other irregular expenses</td><td>$50 / $30</td></tr><tr><td>Emergency savings</td><td>Choose an amount intentionally; $100 example</td></tr><tr><td>Insurance</td><td>If not payroll-deducted, research a realistic premium: <a href=\"https://www.healthcare.gov/see-plans/\" target=\"_blank\" rel=\"noopener noreferrer\">HealthCare.gov plan information</a> (no personal data); renters insurance is separate from rent.</td></tr><tr><td>Transit</td><td>Use your city's official transit fares; <a href=\"https://www.rtd-denver.com/fares-passes\" target=\"_blank\" rel=\"noopener noreferrer\">Denver-area RTD example</a>.</td></tr><tr><td>Student loans / debt</td><td>Use your Units 6/7 plan or a fictional payment; <a href=\"https://studentaid.gov/loan-simulator/\" target=\"_blank\" rel=\"noopener noreferrer\">Federal Student Aid loan simulator</a> (no sign-in needed for this lesson's estimates). $0 if no obligation.</td></tr><tr><td>Utilities / internet</td><td>Use Day 1 research or local provider information; use your share only.</td></tr></tbody></table></div><p>Annual registration of $240 is $20/month. Upfront costs such as deposits, moving and a down payment are separate from monthly bills. Review the charts and monthly/annual balance after all amounts are filled. Savings are intentional allocations, not just leftovers.</p>",
        "fields": [
          {
            "id": "budgetRows",
            "label": "Monthly budget — all expenses",
            "type": "table",
            "hint": "All 41 categories need an amount and basis. Use Import Day 1 research first, then the suggested estimates if useful. Review every estimate. Enter $0 and the correct basis when appropriate. A deficit is allowed today."
          },
          {
            "id": "housingCheck",
            "label": "Check housing, utilities and pet costs.",
            "type": "textarea",
            "hint": "One short sentence: explain one included bill or share and one upfront cost.",
            "frames": [
              "My housing total includes…",
              "I avoided double counting… and still need to verify…"
            ],
            "optional": false
          },
          {
            "id": "foodCheck",
            "label": "Check food and household spending.",
            "type": "textarea",
            "hint": "One short sentence: explain how your groceries and eating out became monthly costs.",
            "frames": [
              "My monthly food plan includes…",
              "I converted… using… and accounted for…"
            ],
            "optional": false
          },
          {
            "id": "transportCheck",
            "label": "Check transportation costs.",
            "type": "textarea",
            "hint": "One short sentence: identify your transportation choice and a cost beyond the payment.",
            "frames": [
              "My transportation choice is… so I budgeted…",
              "I included… because the full cost is…"
            ],
            "optional": false
          },
          {
            "id": "savingsPlan",
            "label": "How will you save for emergencies and long-term goals?",
            "type": "textarea",
            "hint": "One short sentence: identify your monthly emergency and retirement contributions, including any payroll deductions.",
            "frames": [
              "I plan to save… each month for…",
              "My allocations protect… while leaving room for…"
            ],
            "optional": false
          },
          {
            "id": "balanceReflection",
            "label": "Does your plan balance? What surprised you?",
            "type": "textarea",
            "hint": "One or two sentences: report income, total allocations and monthly/annual surplus or deficit; explain what surprised you. Do not fix your budget yet.",
            "frames": [
              "My income is… and my monthly allocations are…",
              "The difference of… means I need to…"
            ],
            "optional": false
          }
        ]
      }
    ],
    [
      {
        "id": "decisions",
        "title": "1 · Needs, wants and financial choices",
        "intro": "<p><strong>Today: 45 minutes in this HTML, then a separate article quiz and friend case study.</strong> First make independent decisions; then defend them during discussion. No “it depends” answer. Choose a side using the information given, and explain what matters in that particular situation.</p><p>A <strong>need</strong> supports basic living, safety, health or the ability to meet important responsibilities. A <strong>want</strong> improves comfort, convenience or enjoyment beyond what is necessary in the circumstances. A want is not automatically bad. A need does not justify unlimited spending: the service you need and the particular product you choose are different.</p><p><strong>Worked example:</strong> A worker needs shoes that meet workplace safety requirements. A $70 compliant pair may meet that need; a $220 designer pair chosen mainly for style adds a want. The difference is $150 available for other priorities.</p><div class=\"notice\"><strong>STOP — decide independently before discussing.</strong> For every scenario below, choose Need or Want and write a brief defense. There are no automatic right/wrong classifications: the quality of your evidence matters. After discussion you may change your position. If working independently, consider the strongest argument for the opposite choice.</div><div class=\"scroll\"><table><thead><tr><th>#</th><th>Scenario</th></tr></thead><tbody><tr><th scope=\"row\">1</th><td>A basic phone for a worker whose employer sends shift changes by text.</td></tr><tr><th scope=\"row\">2</th><td>Replacing a functioning phone with a $1,200 flagship model because friends have upgraded.</td></tr><tr><th scope=\"row\">3</th><td>Basic home internet for a student taking required online courses who has no reliable alternative.</td></tr><tr><th scope=\"row\">4</th><td>The most expensive gigabit internet tier when a basic plan meets the household's actual needs.</td></tr><tr><th scope=\"row\">5</th><td>A car for a worker with a safe, reliable bus route that runs during all scheduled shifts.</td></tr><tr><th scope=\"row\">6</th><td>Reliable transportation for a night-shift worker after the last bus leaves, with no safe walking route or carpool.</td></tr><tr><th scope=\"row\">7</th><td>A private apartment for a person who has a safe, suitable roommate option.</td></tr><tr><th scope=\"row\">8</th><td>A gym membership when free exercise options meet the person's health needs.</td></tr><tr><th scope=\"row\">9</th><td>Restaurant delivery three nights each week for a person with time, equipment and food to cook.</td></tr><tr><th scope=\"row\">10</th><td>Renters insurance for a tenant who could not afford to replace belongings after a covered loss.</td></tr></tbody></table></div><p>Discussion: Which facts changed your judgment? Can two people reasonably choose different answers? When does a useful service become an unnecessarily expensive purchase?</p><p>Keep the last line in your response for your budget trade-off evaluation. You can return to this section after revising your budget.</p>",
        "fields": [
          {
            "id": "tradeoffReason",
            "label": "Needs or wants — defend your decisions and evaluate your budget trade-offs",
            "type": "textarea",
            "hint": "For each scenario, record Need or Want and a brief reason (1–2 phrases). After revising your budget, add which of your two changes is easier to sustain and why. Use the numbered response guide above. Your reasoning matters more than agreeing with someone else's classification.",
            "frames": [
              "For #…, I chose Need/Want because…",
              "Although… might be useful, I would classify it as… because…; my more sustainable budget change is…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "adjust",
        "title": "2 · Make my budget work",
        "intro": "<div class=\"notice\"><strong>Start with your Day 2 budget.</strong> Use the highlighted copy button above the table. If you later change Day 2, review those changes here; do not reset your revised budget unless you want to replace your recorded amounts.</div><p><strong>Budget reality check:</strong> A $3,000 paycheck with $3,450 allocated produces a $450 deficit. A $3,000 paycheck with $3,000 allocated produces a zero balance, which may be fine if emergency and retirement savings are already included. A $350 surplus is not automatically better if necessary expenses are missing.</p><p><strong>Fixed expenses</strong> generally stay stable each month; <strong>variable expenses</strong> change with use. <strong>Contractual obligations</strong> are bills you agreed to pay, such as a lease or loan. <strong>Discretionary spending</strong> is spending you have more choice over. These categories overlap: rent can be both fixed and essential, and a subscription can be both fixed and discretionary.</p><div class=\"scroll\"><table><thead><tr><th>Illustrative strategy</th><th>Monthly improvement</th><th>Annual improvement</th><th>Trade-off</th></tr></thead><tbody><tr><td>Cancel unused subscription</td><td>$15</td><td>$180</td><td>Lose access</td></tr><tr><td>Switch phone plan</td><td>$35</td><td>$420</td><td>Check coverage and contract</td></tr><tr><td>Reduce delivery</td><td>$100</td><td>$1,200</td><td>More cooking time; include replacement groceries</td></tr><tr><td>Change transportation</td><td>$275</td><td>$3,300</td><td>Check loan payoff, transit access, insurance and fuel</td></tr><tr><td>Share housing at lease renewal</td><td>$500</td><td>$6,000</td><td>Less privacy; moving costs</td></tr></tbody></table></div><p>These are fictional examples, not guaranteed savings. Consider three possibilities before choosing two. A large deficit may require changing housing, transportation or income over time, not just canceling subscriptions. If you already have a surplus, use this chance to improve financial flexibility. An income increase is a possible future strategy, but keep the Day 2 take-home figure fixed in this comparison.</p><div class=\"notice\"><strong>STOP — check your original numbers.</strong> Use Copy preceding budget into blank rows. Original Day 2 amounts remain unchanged. Revise at least two meaningful amounts; check related expenses. Reset only changes Day 3. Do not pretend a contract disappears or reduce necessary insurance simply to make the numbers work.</div>",
        "fields": [
          {
            "id": "originalBalance",
            "label": "Day 2 original surplus or deficit ($)",
            "type": "computed",
            "hint": "Click Calculate and record to use your Day 2 take-home pay minus all Day 2 allocations. A negative balance is a deficit; zero can be reasonable if savings are already allocated. If Day 2 is incomplete, finish missing amounts first."
          },
          {
            "id": "adjustedBudgetRows",
            "label": "Revised monthly budget",
            "type": "table",
            "hint": "Copy Day 2 into blank rows, then revise at least two meaningful expenses. Original amounts are read-only. Update all affected costs. Preserve essential expenses and existing obligations; do not solve a deficit by ignoring bills. This revision never changes Day 2."
          },
          {
            "id": "changeOne",
            "label": "First change",
            "type": "textarea",
            "hint": "Identify your first realistic change, old and new monthly amounts, annual impact and a trade-off. If a lease or loan limits the change, explain when it becomes possible.",
            "frames": [
              "I changed… from $… to $…",
              "This frees/costs… per month because…"
            ],
            "optional": false
          },
          {
            "id": "changeTwo",
            "label": "Second change",
            "type": "textarea",
            "hint": "Identify another realistic change, old and new monthly amounts, annual impact and what you give up. Compare it with a third strategy you considered but did not select.",
            "frames": [
              "My second change was…",
              "The trade-off of changing… is…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "future",
        "title": "3 · Plan for future expenses",
        "intro": "<div class=\"notice\"><strong>After changing your revised budget:</strong> Revisit each savings calculator, record the updated plan, and check that your written explanation still matches.</div><p>Today you will answer two different financial questions: <strong>How long will it take to save for a goal?</strong> and <strong>How much should I save each month for a future bill?</strong> Use the two tools below to help with the math, then explain how the results fit your revised budget.</p><p>A <strong>sinking fund</strong> sets money aside for a predictable future expense. An <strong>emergency fund</strong> is for unexpected necessary expenses or income loss. Both can help prevent expensive debt. A savings goal can be for a planned purchase or another financial priority.</p><div class=\"scroll\"><table><thead><tr><th></th><th>Savings goal</th><th>Sinking fund</th></tr></thead><tbody><tr><th>Purpose</th><td>Reach a chosen goal</td><td>Prepare for a known future expense</td></tr><tr><th>You decide</th><td>Monthly contribution</td><td>When the bill is due</td></tr><tr><th>Calculate</th><td>Months needed</td><td>Monthly amount to set aside</td></tr></tbody></table></div><p>Your revised budget balance is shown with each activity. Remember that savings already included in your budget are not extra money left over. Use an existing savings allocation where appropriate, or return to section 2 to adjust your budget. Do not count the same contribution twice.</p>",
        "fields": [
          {
            "id": "savingsGoal",
            "label": "1. How long will it take me to save for something I want?",
            "type": "textarea",
            "hint": "Choose a fictional goal such as a vacation, furniture, computer, car down payment or moving out. Enter its cost, how much you have already set aside (0 is fine), and a realistic monthly contribution. Click Record savings plan to put the calculation in your response. Then add one or two sentences: Can you afford that contribution in your revised budget? What could you change to reach your goal sooner?",
            "frames": [
              "I can realistically set aside $… per month because my revised budget…",
              "To reach my goal sooner without neglecting essential bills, I could… because…"
            ],
            "optional": false,
            "before": "<div class=\"notice\"><strong>Worked example — a vacation:</strong> Cost $1,200; already saved $200; monthly contribution $100. Remaining $1,000 ÷ $100 per month = <strong>10 months</strong>. Round up to a whole month; assume consistent contributions and no interest.</div>"
          },
          {
            "id": "irregularExpensePlan",
            "label": "2. How can I prepare for a large future bill?",
            "type": "textarea",
            "hint": "Choose a predictable expense from your fictional life, such as tires, registration, gifts or an annual subscription. Enter the cost, amount already reserved (0 is fine), and months until payment is due. Click Record sinking fund plan to put the calculation in your response. Then explain which budget category will cover the reserve and whether you need to adjust that amount. Do not count an existing reserve twice.",
            "frames": [
              "I expect… to cost $… in… months, so I need to reserve…",
              "My budget already includes / will need to include… in the… category because…"
            ],
            "optional": false,
            "before": "<div class=\"notice\"><strong>Worked example — replacement tires:</strong> Tires will cost $800 in 10 months. Nothing has been saved yet. $800 ÷ 10 = <strong>$80 per month</strong>. If $200 is already reserved, ($800 − $200) ÷ 10 = $60 per month instead. Round the required contribution up to the nearest cent.</div>"
          }
        ]
      },
      {
        "id": "reflect",
        "title": "4 · Evaluate my revised plan",
        "intro": "<p>Return to the first section to finish the final line of your needs/wants and trade-off response. Check your revised budget, including any savings changes you made. Decide whether the plan protects your essential needs, covers predictable bills and leaves you prepared for future problems.</p><div class=\"notice\"><strong>Next assignments:</strong> After submitting your Day 3 project PDF, read <a href=\"https://www.fidelity.com/learning-center/personal-finance/common-spending-mistakes\" target=\"_blank\" rel=\"noopener noreferrer\">Fidelity's article on cutting costs where it counts</a> and complete the separate Google Forms quiz posted by your teacher. Then complete the separate <em>My Friend Has Money Problems</em> case study. These are separate formative grades and are not part of this project's completion score.</div>",
        "fields": [
          {
            "id": "budgetReflection",
            "label": "How does your revised budget compare with the original?",
            "type": "textarea",
            "hint": "Use your original and revised monthly balances, annual improvement, and one realistic next step. If you still have a deficit, explain what could address it rather than inventing income. If already balanced, consider whether your savings plan is adequate.",
            "frames": [
              "My revised balance is… compared with…",
              "The change improves or reduces my financial flexibility because…"
            ],
            "optional": false
          }
        ]
      }
    ],
    [
      {
        "id": "consumer",
        "title": "1 · Am I actually saving money?",
        "intro": "<div class=\"notice\"><strong>Check the grocery starting amount.</strong> The calculator uses your latest available revised grocery budget when first opened. If you already recorded grocery estimates, review the saved assumptions and record updated results if your budget changed.</div><p><strong>Opening: the cream cheese problem.</strong> A shopper found a huge tub of cream cheese at a warehouse club. The unit price was excellent, but the shopper lived alone and had no use for that much. Was it really a bargain?</p><div class=\"scroll\"><table><thead><tr><th>Regular package</th><th>Bulk package</th></tr></thead><tbody><tr><td>8 oz · $2.99<br>37.4¢/oz</td><td>48 oz · $8.99<br>18.7¢/oz</td></tr></tbody></table></div><p>If only 8 oz is eaten, the bulk purchase costs $8.99 for those 8 oz, or $1.12 per ounce actually consumed. The regular package costs $2.99 for the same amount. The $6 extra could have been used elsewhere. All product examples below use fictional prices.</p><h3>Where are groceries cheaper in the Denver area?</h3><p>Consumer Reports compared grocery prices in 2026. The table expresses its Denver-area results as the price of a comparable basket relative to Walmart at $100.</p><div class=\"scroll\"><table><thead><tr><th>Store</th><th>Relative price</th><th>Price index</th><th>Difference</th></tr></thead><tbody><tr><th scope=\"row\">Costco</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:58.692307692307686%;background:#286e60;height:16px;border-radius:4px\"></div></div></td><td>$76.30</td><td>-23.7%</td></tr><tr><th scope=\"row\">Walmart</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:76.92307692307693%;background:#516b80;height:16px;border-radius:4px\"></div></div></td><td>$100.00</td><td>Baseline</td></tr><tr><th scope=\"row\">Target</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:80.46153846153847%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$104.60</td><td>+4.6%</td></tr><tr><th scope=\"row\">King Soopers</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:83%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$107.90</td><td>+7.9%</td></tr><tr><th scope=\"row\">Safeway</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:83.6923076923077%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$108.80</td><td>+8.8%</td></tr><tr><th scope=\"row\">Save A Lot</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:91.76923076923077%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$119.30</td><td>+19.3%</td></tr><tr><th scope=\"row\">Whole Foods</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:99.6923076923077%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$129.60</td><td>+29.6%</td></tr><tr><th scope=\"row\">Trader Joe’s</th><td><div style=\"background:#e4eaf0;border-radius:4px;min-width:100px\"><div style=\"width:100%;background:#946228;height:16px;border-radius:4px\"></div></div></td><td>$130.00</td><td>+30.0%</td></tr><tr><th>Sprouts</th><td colspan=\"3\">Not reported in this comparison; investigate individual items.</td></tr><tr><th>Sam’s Club</th><td colspan=\"3\">Not reported in this comparison; investigate individual items.</td></tr></tbody></table></div><p>Sources: <a href=\"https://www.consumerreports.org/money/prices-price-comparison/most-and-least-expensive-supermarkets-a3157951568/\" target=\"_blank\" rel=\"noopener noreferrer\">Consumer Reports, February 20, 2026</a>; <a href=\"https://www.aol.com/articles/best-cheapest-grocery-stores-colorado-110235000.html\" target=\"_blank\" rel=\"noopener noreferrer\">Coloradoan reporting, July 14, 2026</a>. Baskets differ by available products. These estimates are not identical shopping lists, guaranteed savings or live prices. Membership, travel, waste and promotions are not included. A $350 Walmart-equivalent monthly basket at the study’s Costco index would be about $267.05, or $995.40 less per year before extra costs. Your own results may differ.</p><p>Compare local prices: <a href=\"https://www.denver7.com/smartshopper\" target=\"_blank\" rel=\"noopener noreferrer\">Denver7 price tracker</a> · <a href=\"https://www.costco.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Costco</a> · <a href=\"https://www.samsclub.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Sam’s Club</a> · <a href=\"https://www.walmart.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Walmart</a> · <a href=\"https://www.kingsoopers.com/\" target=\"_blank\" rel=\"noopener noreferrer\">King Soopers</a> · <a href=\"https://www.safeway.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Safeway</a> · <a href=\"https://www.sprouts.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Sprouts</a> · <a href=\"https://www.target.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Target</a>. Online prices can differ from in-store prices; use the same product, size and location when comparing. No sign-in or purchase required.</p><h3>Which package actually fits your life?</h3><p>Unit price = total price ÷ quantity. Compare the same units. Effective cost = total price ÷ quantity actually used. A lower unit price does not guarantee a better decision.</p><div class=\"scroll\"><table><thead><tr><th>Product</th><th>Regular</th><th>Bulk</th><th>Situation</th></tr></thead><tbody><tr><td>Detergent</td><td>50 oz, $8.49</td><td>100 oz, $14.99</td><td>$12 until payday; out of detergent.</td></tr><tr><td>Strawberries</td><td>1 lb, $3.49</td><td>2 lb, $5.49</td><td>Live alone; expect to eat only 1 lb.</td></tr><tr><td>Toilet paper</td><td>6 equal rolls, $6</td><td>24 equal rolls, $18</td><td>Only room for 6 rolls; no extra storage.</td></tr><tr><td>Frozen chicken</td><td>2 lb, $9</td><td>6 lb, $21</td><td>Family of four; enough freezer space; will eat all 6 lb.</td></tr><tr><td>Rice</td><td>2 lb, $3.60</td><td>10 lb, $12</td><td>Cook rice often; enough cash and dry pantry space.</td></tr><tr><td>Cream cheese</td><td>8 oz, $2.99</td><td>48 oz, $8.99</td><td>Single person; will use only 8 oz.</td></tr></tbody></table></div><p>STOP: Think independently, then discuss with a partner. Can the option with the lower unit price be the wrong purchase? Compare cash flow, storage, spoilage and actual consumption.</p><h3>Should I pay for a warehouse membership?</h3><p>Standard annual membership prices checked December 2, 2026: <a href=\"https://www.costco.com/f/-/join-costco\" target=\"_blank\" rel=\"noopener noreferrer\">Costco</a> Gold Star $65, Executive $130; <a href=\"https://www.samsclub.com/join\" target=\"_blank\" rel=\"noopener noreferrer\">Sam’s Club</a> Club $60, Plus $120. Excludes promotions and applicable taxes. At 10% savings with no waste or extra travel, Costco requires $650 of comparable annual spending ($54.17/month, rounded up); Sam’s Club requires $600 ($50/month). Premium tiers only make sense if additional benefits on purchases you would make anyway exceed the extra fee.</p><p>Shopping strategy: buy only what you need and will use, compare sales and unit prices, consider storage and travel, and choose a combination of stores if the savings justify your time. Use your fictional budget, not your family’s financial information.</p><h3>Make a shopping plan you can actually use</h3><p>Plan meals, check what is already at home, make a list, compare unit prices, buy only quantities you can use, and use coupons only for things you would buy anyway. Shop at more than one store only if savings justify the extra time and transportation.</p>",
        "fields": [
          {
            "id": "unitPriceComparison",
            "label": "Grocery investigation — choose the better purchase, not just the lower unit price.",
            "type": "textarea",
            "hint": "Record your grocery and membership estimates. In short numbered phrases: (1) Calculate both unit prices for detergent, strawberries and frozen chicken; choose the better purchase for each situation and give a reason. Discuss the other three examples without writing. (2) State your own shopping strategy: which stores, one item to buy in bulk, one to avoid, and whether a membership is worth its cost. Support your choice with your estimate and living circumstances. Optional: compare a real item at Sprouts or Sam’s Club and another local store.",
            "frames": [
              "I would shop at… and buy… in bulk, but avoid… because…",
              "My estimated annual net savings are…; considering my cash, storage and waste, I would…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "purchaseChoices",
        "title": "2 · Who influences my spending?",
        "intro": "<p><strong>Unit 1 review:</strong> Marketing can help you discover useful products, but its purpose is often to encourage spending. Ask whether the purchase meets a need, fits your budget and offers good value.</p><div class=\"scroll\"><table><thead><tr><th>Technique</th><th>Recognize it</th></tr></thead><tbody><tr><th scope=\"row\">Anchoring</th><td>A crossed-out $100 makes $60 seem cheap.</td></tr><tr><th scope=\"row\">Scarcity and urgency</th><td>Only two left; sale ends tonight.</td></tr><tr><th scope=\"row\">Social proof</th><td>Ratings, likes and popularity.</td></tr><tr><th scope=\"row\">Emotional spending</th><td>Shopping to relieve stress or boredom.</td></tr><tr><th scope=\"row\">Targeted advertising</th><td>Ads selected using interests or activity.</td></tr><tr><th scope=\"row\">Personalized algorithms</th><td>Feeds recommend content based on activity.</td></tr><tr><th scope=\"row\">Loyalty rewards</th><td>Points encourage repeat purchases.</td></tr><tr><th scope=\"row\">Free-shipping thresholds</th><td>Spend more to qualify for free shipping.</td></tr><tr><th scope=\"row\">Payment framing</th><td>A small installment hides total cost.</td></tr><tr><th scope=\"row\">Automatic renewal</th><td>A trial becomes a paid subscription.</td></tr><tr><th scope=\"row\">Hidden fees</th><td>Advertised price omits additional charges.</td></tr></tbody></table></div><h3>Influencers: who, why and how effective?</h3><p>Influencers are creators who build audiences around interests such as gaming, fitness, beauty, sports, fashion or personal finance. They may be celebrities or ordinary people. Businesses pay for access to their audiences. Creators may earn sponsorship payments, affiliate commissions, advertising revenue, paid memberships or income from their own products; some receive free products. A recommendation can be sincere and still involve a financial incentive.</p><p>Influencers can be persuasive because they seem relatable, create repeated exposure, model a desirable lifestyle and benefit from social proof. A <strong>parasocial relationship</strong> is a one-sided feeling of connection to someone who does not personally know you.</p><div class=\"scroll\"><table><thead><tr><th>Group</th><th>Reported purchasing after seeing influencer content</th></tr></thead><tbody><tr><th scope=\"row\">Social media users who follow influencers</th><td><div style=\"background:#e4eaf0;min-width:100px\"><div style=\"width:53%;height:14px;background:#286e60\"></div></div>53%</td></tr><tr><th scope=\"row\">Social media users ages 18–29</th><td><div style=\"background:#e4eaf0;min-width:100px\"><div style=\"width:41%;height:14px;background:#286e60\"></div></div>41%</td></tr><tr><th scope=\"row\">All adult social media users</th><td><div style=\"background:#e4eaf0;min-width:100px\"><div style=\"width:30%;height:14px;background:#286e60\"></div></div>30%</td></tr></tbody></table></div><p>Source: <a href=\"https://www.pewresearch.org/short-reads/2022/11/21/for-shopping-phones-are-common-and-influencers-have-become-a-factor-especially-for-young-adults/\" target=\"_blank\" rel=\"noopener noreferrer\">Pew Research Center, July 2022 survey of 6,034 U.S. adults</a>. Self-reported purchases, not conversion rates or proof of causation.</p><p>Look for clear disclosures such as #ad, Paid partnership or statements about affiliate commissions. Relevant financial relationships, including free products, should be disclosed clearly. See real disclosure examples in <a href=\"https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers\" target=\"_blank\" rel=\"noopener noreferrer\">FTC Disclosures 101 for Social Media Influencers</a>. Do not sign in to social media for class.</p><p>STOP: Why might a creator's recommendation feel more trustworthy than a traditional advertisement? What would you check independently?</p><p>Compare the total cost, not just the advertised price or monthly payment. Businesses can use urgency, scarcity, social proof, anchoring (a reference price), automatic renewal, hidden fees and sponsored recommendations to influence decisions.</p><p><strong>Subscription:</strong> a $9.99 monthly plan costs $119.88/year before tax. A $90 annual plan may save $29.88 if you use it all year, but has upfront cost and may have cancellation limits. A free trial can renew automatically.</p><p><strong>Purchase financing:</strong> $180 cash vs. 12 payments of $19 costs $228, a $48 difference. A no-interest offer may have late fees or deferred-interest conditions. Read terms and compare totals.</p><p>Buy now, pay later (BNPL) splits a purchase into payments. A $600 laptop paid in four $150 installments still costs $600 before fees; twelve $65 payments cost $780. Check due dates, fees and affordability, even when interest is zero.</p>",
        "fields": [
          {
            "id": "subscriptionComparison",
            "label": "Compare two ways to buy a subscription or service.",
            "type": "textarea",
            "hint": "Use the example above ($9.99 monthly versus $90 annually): record both annual totals, one cancellation or renewal consideration, and your choice. A short answer is enough; no research required.",
            "frames": [
              "The monthly option costs… per year versus…",
              "The cheaper total is… but I also consider…"
            ],
            "optional": false
          },
          {
            "id": "purchaseComparison",
            "label": "Compare cash and financing or two actual purchase offers.",
            "type": "textarea",
            "hint": "Use the $600 laptop example. Compare the cash total, four-payment total and twelve-payment total, then state one budget or payment-timing concern. No research required.",
            "frames": [
              "The cash option costs… and the installment option costs…",
              "The extra… affects my budget or future savings by…"
            ],
            "optional": false
          },
          {
            "id": "adAnalysis",
            "label": "Analyze a real advertisement or product listing.",
            "type": "textarea",
            "hint": "Answer and check the ten scenarios. Choose one advertising example already shown; in 1–2 sentences name a technique or incentive and what you would verify.",
            "frames": [
              "The ad encourages spending by…",
              "The claim… could be misleading if…; I would verify…"
            ],
            "optional": false,
            "practice": [
              {
                "question": "Your cart contains $67 of items you need. Shipping costs $7; free shipping requires a $100 purchase. You need nothing else. What is the lowest-cost choice?",
                "options": [
                  "Add $33 to the cart.",
                  "Pay the $7 shipping fee.",
                  "Buy another item on credit.",
                  "Upgrade to express shipping."
                ],
                "key": 1,
                "why": "$74 is less than $100. Free shipping can encourage extra spending."
              },
              {
                "question": "A creator earns 15% of an $80 qualifying sale through a discount code. What matters when evaluating the recommendation?",
                "options": [
                  "The product must be unsafe.",
                  "The discount removes the incentive.",
                  "The creator cannot use the product.",
                  "The creator earns $12 per sale."
                ],
                "key": 3,
                "why": "An affiliate commission creates a financial incentive, not proof that a product is bad."
              },
              {
                "question": "After watching sneaker videos, you see more sneaker ads. What best explains this?",
                "options": [
                  "Personalized recommendations based on activity.",
                  "Independent evidence you need new shoes.",
                  "A decrease in the cost of sneakers.",
                  "An increase in your available income."
                ],
                "key": 0,
                "why": "Platforms can personalize recommendations from engagement. Exposure does not establish need."
              },
              {
                "question": "A jacket says 'Was $180, now $90.' What should you check before treating it as a bargain?",
                "options": [
                  "Whether the sale sign is colorful.",
                  "Whether the jacket has a popular logo.",
                  "Prices for comparable jackets elsewhere.",
                  "Whether the store offers gift wrapping."
                ],
                "key": 2,
                "why": "A reference price can anchor your judgment; compare actual alternatives."
              },
              {
                "question": "A sale timer says two minutes remain. You are unsure whether the item fits your budget. What is best?",
                "options": [
                  "Pause and compare before buying.",
                  "Purchase now and check the budget later.",
                  "Buy two to avoid missing the sale.",
                  "Use installments to beat the timer."
                ],
                "key": 0,
                "why": "Urgency does not change affordability."
              },
              {
                "question": "You feel stressed and want to buy $90 headphones you had not planned to purchase. What is a useful response?",
                "options": [
                  "Use a rewards card immediately.",
                  "Buy them before checking your balance.",
                  "Choose the most popular brand.",
                  "Wait and reconsider the purchase later."
                ],
                "key": 3,
                "why": "A waiting period helps separate emotional impulses from planned needs."
              },
              {
                "question": "A loyalty program offers $5 in points if you spend $30 more on unnecessary items. What should you do?",
                "options": [
                  "Spend $30 to earn the reward.",
                  "Skip the extra purchase.",
                  "Borrow $30 to earn the points.",
                  "Purchase a second membership."
                ],
                "key": 1,
                "why": "Spending $30 for $5 in rewards is not a saving if the items are unnecessary."
              },
              {
                "question": "A product has thousands of likes and a creator's enthusiastic review. What is the strongest next step?",
                "options": [
                  "Assume popularity proves quality.",
                  "Choose it because the creator is familiar.",
                  "Compare independent reviews and specifications.",
                  "Treat the number of likes as a warranty."
                ],
                "key": 2,
                "why": "Social proof is not independent evidence of quality or suitability."
              },
              {
                "question": "A free trial renews at $14 monthly unless canceled. You only want the trial. What is best?",
                "options": [
                  "Check terms and set a cancellation reminder.",
                  "Assume deleting the app cancels it.",
                  "Ignore the renewal until the next bill.",
                  "Assume no charge is possible."
                ],
                "key": 0,
                "why": "Understand cancellation rules and deadlines before enrolling."
              },
              {
                "question": "A laptop costs $600 cash or 12 payments of $65 with no other fees. Which statement is accurate?",
                "options": [
                  "Both options cost $600.",
                  "Financing costs $780 in total.",
                  "The installment option saves $180.",
                  "Cash costs $65 more than financing."
                ],
                "key": 1,
                "why": "12 × $65 = $780, or $180 more than cash. Consider timing and total cost."
              }
            ],
            "before": "<h3>Investigate real advertising examples</h3><p>These historical examples come from FTC enforcement materials. Select either image to open the full-size JPEG in a new tab. Original FTC sources and text descriptions are also provided. No account or social-media sign-in is needed.</p><div class=\"notice\"><strong>Example A · Paid social-media endorsement (2020)</strong><figure style=\"margin:12px 0\"><a href=\"assets/day4-teami-endorsement.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Open full-size Teami endorsement example\"><img src=\"assets/day4-teami-endorsement.jpg\" alt=\"FTC social media post dated March 6, 2020, showing a creator wearing a face mask and displaying a Teami product; FTC text describes an allegedly hidden paid endorsement disclosure.\" width=\"422\" height=\"450\" style=\"display:block;max-width:100%;height:auto;border:1px solid #98a5ac\"></a><figcaption>FTC, March 6, 2020 — Teami endorsement example. Select image to enlarge.</figcaption></figure><p><a href=\"https://www.ftc.gov/business-guidance/blog/2020/03/ftcs-teami-case-spilling-tea-about-influencers-advertisers\" target=\"_blank\" rel=\"noopener noreferrer\">FTC Teami case: view the original posts</a>. The FTC alleged that some paid endorsements showed products prominently but placed the payment disclosure below the expandable portion of the caption. Where should consumers be able to see the disclosure?</p></div><div class=\"notice\"><strong>Example B · Gaming influencer (2016)</strong><figure style=\"margin:12px 0\"><a href=\"assets/day4-gaming-endorsement.jpg\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Open full-size gaming endorsement example\"><img src=\"assets/day4-gaming-endorsement.jpg\" alt=\"YouTube gameplay screenshot of Shadow of Mordor with a creator facecam, video controls and millions of views; sponsorship information is not visible in this screenshot.\" width=\"800\" height=\"600\" style=\"display:block;max-width:100%;height:auto;border:1px solid #98a5ac\"></a><figcaption>Shadow of Mordor gameplay promotion — historical example related to the FTC Warner Bros. case (2016). Select image to enlarge.</figcaption></figure><p><a href=\"https://www.ftc.gov/business-guidance/blog/2016/07/ftc-challenges-influencer-campaign-warner-bros-shadow-mordor-game\" target=\"_blank\" rel=\"noopener noreferrer\">FTC Warner Bros. case: view the original screenshots</a>. The FTC alleged that paid gameplay promotions sometimes hid sponsorship information in expanded video descriptions. What difference does payment make when evaluating a review?</p></div><div class=\"notice\"><strong>Example C · Subscription cancellation (2022 report)</strong><p><a href=\"https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf#page=13\" target=\"_blank\" rel=\"noopener noreferrer\">FTC Bringing Dark Patterns to Light, Figures 7–8</a>. Screens from an ABCmouse cancellation path show a promotion for a discounted annual subscription and several navigation options. The FTC alleged these screens made cancellation difficult. Identify how the offer and navigation may affect a consumer's decision.</p></div><p>Choose one of these examples for your advertisement analysis, or use a different ad you can access. Analyzing the source is more important than copying its wording.</p>"
          }
        ]
      },
      {
        "id": "protectMoney",
        "title": "3 · Recognize scams and AI impersonation",
        "intro": "<p><strong>Five-year goal:</strong> recognize pressure, verify independently, and protect money and information. Scams are not a sign of low intelligence. Anyone can be targeted.</p><div class=\"notice\"><h3>Video 1: How to avoid imposter scams</h3><p><a href=\"https://consumer.ftc.gov/features/how-avoid-imposter-scams\" target=\"_blank\" rel=\"noopener noreferrer\">Watch on the FTC website (opens a new tab)</a>. Return here after watching. If playback is blocked, read the following summary and complete the same activity.</p><p>An imposter pretends to be someone you trust, creates a reason to act quickly and asks for money or information. Pause, contact the real person or organization using a known number or website, and report suspicious requests.</p></div><h3>Fraud in the United States: reported in 2025</h3><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Measure</th><th scope=\"col\">Reported amount</th></tr></thead><tbody><tr><td>All fraud losses</td><td>$15.9 billion</td></tr><tr><td>Fraud reports</td><td>3 million</td></tr><tr><td>Imposter scam losses</td><td>$3.5 billion</td></tr></tbody></table></div><p>Sources: <a href=\"https://www.ftc.gov/news-events/news/press-releases/2026/03/ftc-testifies-joint-economic-committee-agencys-efforts-combat-fraud\" target=\"_blank\" rel=\"noopener noreferrer\">FTC March 2026 testimony</a> and <a href=\"https://www.ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025\" target=\"_blank\" rel=\"noopener noreferrer\">FTC June 2026 imposter data</a>. These are reports, not all incidents; imposter losses are part of total losses, not additional losses. The <a href=\"https://www.ftc.gov/news-events/news/press-releases/2026/10/ftc-issues-annual-report-congress-agencys-actions-protect-older-adults\" target=\"_blank\" rel=\"noopener noreferrer\">FTC October 2026 report</a> says older adults continued to report losses at lower rates than younger adults. Reporting patterns are not the chance that any individual will be scammed.</p><p>STOP: Why might a young person looking for a job, apartment or online bargain be vulnerable?</p><h3>AI makes scams easier to produce and scale</h3><p>Generative AI lowers the skill and time needed to make convincing fraudulent messages, images, audio and video. Criminals can target more people with polished, personalized content. Correct grammar, familiar voices and realistic images are not proof of authenticity. <a href=\"https://www.ic3.gov/psa/2024/psa241203\" target=\"_blank\" rel=\"noopener noreferrer\">FBI public warning on AI-enabled fraud</a>.</p><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Technology</th><th scope=\"col\">Risk</th></tr></thead><tbody><tr><td>AI-generated writing</td><td>Professional-looking fake job offers or bank alerts</td></tr><tr><td>Voice cloning</td><td>A familiar voice asking for emergency money</td></tr><tr><td>Deepfake video</td><td>A fake endorsement of an investment</td></tr><tr><td>Generated images</td><td>Photos of a rental or product that does not exist</td></tr></tbody></table></div><div class=\"notice\"><strong>STOP → THINK → VERIFY → ACT.</strong> Pause before responding. Identify the request. Verify independently through a known contact or official app. Act only when verified. For a family emergency, call the relative back at a known number or contact another trusted person; a private family verification phrase can help. Do not share that phrase in class.</div><h3>Digital MOVE — choose your first action</h3><p>No movement around the room is required. Choose one action for each fictional situation, then check the reasoning. <strong>Proceed</strong> means the specific request has already been independently verified and is appropriate. <strong>Verify first</strong> means pause and confirm independently before acting. <strong>Stop and protect</strong> means do not comply with an explicitly unsafe request or confirmed fraud; take protective action. Even when you stop, you may need to verify or report afterward. Discuss two choices with a partner or reflect independently.</p><p>A deposited check may appear available before it is discovered to be fake. Never forward money from an unfamiliar check. No scenario contains a real scam link.</p>",
        "fields": [
          {
            "id": "scamResponse",
            "label": "Digital MOVE — choose an action and explain your reasoning",
            "type": "textarea",
            "hint": "Select and check an action for each scenario below. Then explain in 1–2 sentences how you would independently verify the familiar-voice emergency and why recognizing a familiar voice is not enough.",
            "frames": [
              "For the familiar voice, I would verify by…",
              "Even if the voice sounds authentic, I would… because…"
            ],
            "optional": false,
            "move": [
              {
                "question": "You open your bank app yourself and confirm a purchase you recognize. No additional information or payment is requested.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 0,
                "why": "This is a recognized transaction in a trusted channel. No extra action is necessary."
              },
              {
                "question": "A bank text claims a $489.99 charge and asks you to use its link to verify.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 1,
                "why": "Do not use the link. Open the official app or call the number on your card to check."
              },
              {
                "question": "A landlord demands a gift-card deposit before you can view an apartment.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 2,
                "why": "Do not send gift cards. This payment demand is unsafe. Verify the property through independent sources."
              },
              {
                "question": "A recruiter sends an unexpected job offer. The employer's identity is not yet confirmed; no payment is requested.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 1,
                "why": "Find the employer's official careers page and verify the offer through a known contact."
              },
              {
                "question": "A new employer sends a check and instructs you to forward part of the money to a supplier.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 2,
                "why": "Do not forward funds. Contact your bank and independently verify the employer; the check may be fake."
              },
              {
                "question": "A marketplace buyer asks for your one-time account verification code.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 2,
                "why": "Do not disclose codes. Secure the account if you already shared one."
              },
              {
                "question": "A caller sounds like your sibling and asks for emergency money. You have not confirmed the situation.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 1,
                "why": "Call your sibling at a known number or contact a trusted relative. AI can imitate voices."
              },
              {
                "question": "You see a delivery-fee request in a text from an unknown sender.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 1,
                "why": "Check your order or carrier's official site independently; do not click or enter payment information."
              },
              {
                "question": "Your bank confirms an unauthorized charge after you call the number on your card.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 2,
                "why": "Ask the bank to secure your account and dispute the charge immediately."
              },
              {
                "question": "You contacted your verified employer through its official portal, confirmed the interview and received a normal scheduling request with no fee or sensitive information.",
                "options": [
                  "Proceed",
                  "Verify first",
                  "Stop and protect"
                ],
                "key": 0,
                "why": "The request is verified and appropriate. Continue through the trusted channel."
              }
            ]
          }
        ]
      },
      {
        "id": "identityProtect",
        "title": "4 · Prevent and detect identity theft",
        "intro": "<div class=\"notice\"><h3>Video 2: Why care about identity theft?</h3><p><a href=\"https://consumer.ftc.gov/media/79861\" target=\"_blank\" rel=\"noopener noreferrer\">Watch on the FTC website (opens a new tab)</a>. Return here after watching. If playback is blocked, read the following summary and complete the same activity.</p><p>Personal information can be misused to obtain credit, make purchases or impersonate someone. Monitoring accounts, protecting credentials and reviewing credit reports can help detect misuse early.</p></div><h3>Know the difference</h3><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Term</th><th scope=\"col\">Meaning / example</th></tr></thead><tbody><tr><td>Scam</td><td>Deception to obtain money or information; a fake apartment listing.</td></tr><tr><td>Financial fraud</td><td>Unauthorized or deceptive financial activity; an unrecognized card purchase.</td></tr><tr><td>Identity theft</td><td>Misuse of personal information; a new credit account opened in your name.</td></tr><tr><td>Data breach</td><td>Unauthorized exposure of information; not necessarily actual identity theft.</td></tr><tr><td>Phishing</td><td>A deceptive message seeking information or account access.</td></tr></tbody></table></div><p><strong>Protect yourself:</strong> Use unique strong passwords, a password manager if appropriate, multifactor authentication, current software and transaction alerts. Never disclose a one-time code to someone who contacts you. Review accounts and credit reports. A credit freeze helps prevent many fraudulent new credit accounts; it does not stop unauthorized use of an existing card.</p><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Credit freeze</th><th scope=\"col\">Initial fraud alert</th></tr></thead><tbody><tr><td>Free; restricts access to credit reports.</td><td>Free; requires creditors to take reasonable steps to verify identity.</td></tr><tr><td>Contact all three bureaus separately.</td><td>Contact one bureau; it informs the other two.</td></tr><tr><td>Stays until lifted or removed.</td><td>One year; renewable.</td></tr><tr><td>Does not lower your credit score.</td><td>Does not lower your credit score.</td></tr></tbody></table></div><p>Official information: <a href=\"https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts\" target=\"_blank\" rel=\"noopener noreferrer\">FTC freeze and fraud alert guide</a> · <a href=\"https://www.equifax.com/personal/credit-report-services/credit-freeze/\" target=\"_blank\" rel=\"noopener noreferrer\">Equifax</a> · <a href=\"https://www.experian.com/freeze/center.html\" target=\"_blank\" rel=\"noopener noreferrer\">Experian</a> · <a href=\"https://www.transunion.com/credit-freeze\" target=\"_blank\" rel=\"noopener noreferrer\">TransUnion</a> · <a href=\"https://www.annualcreditreport.com/\" target=\"_blank\" rel=\"noopener noreferrer\">AnnualCreditReport.com</a>. For class, browse information only. Do not enter personal data, create accounts or freeze credit.</p><h3>Which protection fits?</h3><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Situation</th><th scope=\"col\">Choose a useful protective action</th></tr></thead><tbody><tr><td>1. Password exposed in a data breach</td><td>What should you change or enable?</td></tr><tr><td>2. Social Security number stolen</td><td>How can you reduce new-account fraud?</td></tr><tr><td>3. Unrecognized charge on a card</td><td>Who should you contact?</td></tr><tr><td>4. Legitimate apartment application; credit frozen</td><td>How can you allow the needed credit check?</td></tr><tr><td>5. Suspect someone opened a loan in your name</td><td>Where can you review credit information?</td></tr><tr><td>6. Caller requests a one-time code</td><td>What should you do instead?</td></tr></tbody></table></div>",
        "fields": [
          {
            "id": "consumerProtection",
            "label": "Choose a protection and evaluate a purchase",
            "type": "textarea",
            "hint": "Give a short protective action for situations 1–6. For the used-car question, write one sentence explaining why a history report is not a substitute for an inspection.",
            "frames": [
              "For situation… the protection I would use is…",
              "The car history report does not establish…; before buying I would also…"
            ],
            "optional": false,
            "before": "<p><a href=\"https://consumer.ftc.gov/articles/buying-used-car-dealer\" target=\"_blank\" rel=\"noopener noreferrer\">FTC Buying a Used Car From a Dealer</a>: a history report and an independent mechanical inspection serve different purposes. Review written terms and the Buyers Guide before committing.</p>"
          }
        ]
      },
      {
        "id": "identityRecover",
        "title": "5 · Recover from fraud and identity theft",
        "intro": "<p>Act quickly. The goal is to stop further damage, secure accounts, investigate, report and correct fraudulent information. These steps may overlap.</p><h3>Why your payment method matters</h3><div class=\"scroll\"><table><thead><tr><th>Payment</th><th>What to do if fraud occurs</th></tr></thead><tbody><tr><td>Credit card</td><td>Contact issuer promptly; dispute unauthorized charges.</td></tr><tr><td>Debit card</td><td>Contact bank immediately; money may already be missing from checking. Timing matters.</td></tr><tr><td>Gift card</td><td>Contact card company, retain receipt and ask whether funds can be recovered.</td></tr><tr><td>Wire transfer</td><td>Contact bank or transfer company immediately; ask to reverse or recall.</td></tr><tr><td>Cryptocurrency</td><td>Contact provider if applicable; transfers are generally difficult to reverse.</td></tr><tr><td>Payment app</td><td>Report to app and linked bank/card issuer; protections depend on the transaction.</td></tr></tbody></table></div><p>Unauthorized transactions and payments you authorized because of deception may have different protections. Recovery is not guaranteed. Act immediately, preserve evidence and follow the provider's dispute process. <a href=\"https://consumer.ftc.gov/articles/what-do-if-you-were-scammed\" target=\"_blank\" rel=\"noopener noreferrer\">FTC recovery guidance by payment method</a>.</p>",
        "fields": [
          {
            "id": "consumerReflection",
            "label": "Create an identity theft recovery plan and identify a protective habit.",
            "type": "textarea",
            "hint": "Write four numbered steps for the fictional $4,800 account: stop damage; protect and review credit; report and correct the account; prevent future harm. Include the official recovery site and the three bureaus. No real reports or personal information.",
            "frames": [
              "My first step would be… because…; to protect my credit I would…",
              "To correct the fraudulent account, I would use… and…; one habit that reduces future risk is… because…"
            ],
            "optional": false,
            "before": "<div class=\"notice\"><h3>Video 3: Recovering from identity theft</h3><p><a href=\"https://consumer.ftc.gov/media/79920\" target=\"_blank\" rel=\"noopener noreferrer\">Watch on the FTC website (opens a new tab)</a>. Return here after watching. If playback is blocked, read the following summary and complete the same activity.</p><p>Contact the affected company, secure accounts, review your credit and use IdentityTheft.gov to obtain a recovery plan. Keep records of disputes and follow up. The steps depend on the type of fraud.</p></div><h3>Protect your identity — prevent, detect, recover</h3><p><strong>Identity theft</strong> happens when someone uses your personal information without permission to commit fraud, such as opening a credit card, taking out a loan or claiming benefits in your name. Warning signs include unfamiliar accounts, bills, credit inquiries and purchases. A data breach exposes information but does not necessarily mean someone has used it.</p><p><strong>Prevention:</strong> Use different strong passwords (a password manager can help), turn on multifactor authentication, keep software updated and review account activity. Protect your Social Security number and verification codes. If a message asks for your information, contact the organization using a number or website you find independently, not the message's link. A freeze is a free preventive tool even before theft occurs.</p><div class=\"scroll\"><table><thead><tr><th>Credit freeze</th><th>Initial fraud alert</th></tr></thead><tbody><tr><td>Restricts access to your credit report, making most new-account fraud harder.</td><td>Asks creditors to take reasonable steps to verify your identity before granting new credit.</td></tr><tr><td>Free; contact each of Equifax, Experian and TransUnion separately. Remains until lifted or removed.</td><td>Free; contact any one bureau, which informs the other two. Lasts one year and is renewable. Eligible identity theft victims can request a seven-year extended alert.</td></tr><tr><td colspan=\"2\">Neither lowers your credit score or prevents every kind of identity theft. A freeze does not stop fraudulent use of an existing card. Temporarily lift a freeze when a legitimate lender needs access.</td></tr></tbody></table></div><p><strong>If your identity is stolen:</strong></p><ol><li>Contact affected banks, card issuers or businesses through verified channels immediately. Ask them to secure or close fraudulent accounts, dispute unauthorized transactions and replace compromised cards. Change affected passwords and enable multifactor authentication.</li><li>Place a free credit freeze with all three bureaus and consider a fraud alert. Check your reports for accounts or inquiries you do not recognize at <a href=\"https://www.annualcreditreport.com/\" target=\"_blank\" rel=\"noopener noreferrer\">AnnualCreditReport.com</a>, the federally authorized site.</li><li>Report the theft at <a href=\"https://www.identitytheft.gov/\" target=\"_blank\" rel=\"noopener noreferrer\">IdentityTheft.gov</a>. It provides an FTC identity theft report and a recovery plan based on your situation.</li><li>Follow the recovery plan: contact companies, dispute or request blocking of fraudulent credit information, and keep copies of reports, letters and confirmation numbers. Continue monitoring accounts. Do not assume a fraudulent debt is yours to pay.</li></ol><p>Find official guidance: <a href=\"https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts\" target=\"_blank\" rel=\"noopener noreferrer\">FTC credit freezes and fraud alerts</a> · <a href=\"https://www.identitytheft.gov/CreditBureauContacts\" target=\"_blank\" rel=\"noopener noreferrer\">Official contacts for all three bureaus</a> · <a href=\"https://www.identitytheft.gov/Know-Your-Rights\" target=\"_blank\" rel=\"noopener noreferrer\">Identity theft rights</a> · <a href=\"https://www.identitytheft.gov/Steps\" target=\"_blank\" rel=\"noopener noreferrer\">Recovery steps</a>. If you are under 18, a parent or guardian can help with the special procedures for minors.</p><div class=\"notice\"><strong>Remember in five years:</strong> Check your credit reports. Credit freezes are free. Use IdentityTheft.gov if someone steals your identity.</div><h3>Apply: A fraudulent credit card</h3><p>Imagine you are 22 and applying for an apartment. You discover a credit card you never opened with $4,800 in unpaid debt. Visit the official links above to investigate how you would respond. For class, only read the information: do not create accounts, enter personal information, request your own report, freeze your credit, or file a real report.</p><h3>Beware of recovery scams</h3><p>Someone may contact a victim promising to recover lost money for an upfront fee. Do not pay a stranger who guarantees recovery. Contact your original payment provider and official agencies directly. Recovery is not guaranteed.</p><h3>Keep these resources</h3><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Need</th><th scope=\"col\">Trusted resource</th></tr></thead><tbody><tr><td>Check credit reports</td><td><a href=\"https://www.annualcreditreport.com/\" target=\"_blank\" rel=\"noopener noreferrer\">AnnualCreditReport.com</a></td></tr><tr><td>Identity theft recovery</td><td><a href=\"https://www.identitytheft.gov/\" target=\"_blank\" rel=\"noopener noreferrer\">IdentityTheft.gov</a></td></tr><tr><td>Report a scam</td><td><a href=\"https://reportfraud.ftc.gov/\" target=\"_blank\" rel=\"noopener noreferrer\">ReportFraud.ftc.gov</a></td></tr><tr><td>Freeze credit</td><td>Equifax, Experian and TransUnion (see prior section)</td></tr><tr><td>Financial services complaint</td><td><a href=\"https://www.consumerfinance.gov/complaint/\" target=\"_blank\" rel=\"noopener noreferrer\">CFPB</a></td></tr><tr><td>Colorado consumer help</td><td><a href=\"https://coag.gov/consumer-protection/\" target=\"_blank\" rel=\"noopener noreferrer\">Colorado Attorney General</a></td></tr></tbody></table></div><p>If you sent money, contact the payment provider immediately to ask about stopping or disputing the transaction. Save evidence. Reporting to an agency does not replace contacting the payment provider. <a href=\"https://consumer.ftc.gov/articles/what-do-if-you-were-scammed\" target=\"_blank\" rel=\"noopener noreferrer\">FTC: What to do if you were scammed</a>.</p>"
          }
        ]
      }
    ],
    [
      {
        "id": "financialHealth",
        "title": "1 · Is my budget resilient?",
        "intro": "<p>A balanced budget does not necessarily mean you can survive a setback. Your monthly surplus is money not yet allocated; an emergency savings contribution is money planned for saving each month; an emergency fund is money already accumulated. Never assume future contributions are cash available today.</p><p>STOP: Examine your own Day 3 numbers below. Can you cover an unexpected bill? How could a budget with no deficit still be vulnerable?</p>",
        "fields": []
      },
      {
        "id": "stress",
        "title": "2 · Life happens — three stress tests",
        "intro": "<div class=\"notice\"><strong>After revising Day 3:</strong> Revisit this stress test and select Record calculator results again so your saved explanation and results match the current budget.</div><p>Run each event independently against the same Day 3 budget. Enter a fictional emergency fund balance already available today, including $0 if nothing is saved. Do not enter family finances. The calculator treats one monthly unallocated balance as available during the month; it does not assume that cash is on hand immediately. If you already have a deficit, the calculator includes that gap. Do not double count savings contributions.</p><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Event</th><th scope=\"col\">Type</th><th scope=\"col\">What to investigate</th></tr></thead><tbody><tr><td>$900 necessary car repair (or essential replacement expense if you do not drive)</td><td>One-time</td><td>How much cash is needed this month? Use only accumulated savings.</td></tr><tr><td>$150 monthly rent increase at renewal</td><td>Recurring</td><td>What is the new monthly balance? How can you sustain the change?</td></tr><tr><td>$400 monthly take-home pay reduction for three months</td><td>Temporary recurring</td><td>What is the monthly gap and the three-month gap?</td></tr></tbody></table></div><p>Example: with $150 monthly surplus and $500 accumulated savings, the repair leaves a $250 gap; the rent increase leaves $0/month; reduced income leaves a $250/month gap or $750 over three months before savings. These are separate possibilities, not simultaneous events.</p>",
        "fields": [
          {
            "id": "d5StressTool",
            "label": "Stress-test calculator record",
            "type": "d5stress",
            "optional": true
          },
          {
            "id": "emergencyImpact",
            "label": "Explain the three stress-test results.",
            "type": "textarea",
            "hint": "Record the calculator results above. Then write three brief lines: for each event, identify the funding gap or surplus and one realistic way to respond. For the repair, identify the amount of savings you would use. For the income loss, consider all three months. Treat the events independently; do not spend the same savings across a combined scenario.",
            "frames": [
              "For the… event, my budget shows… so I would…",
              "Because the cost is one-time / recurring, I would use… rather than…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "shortfall",
        "title": "3 · When savings are not enough",
        "intro": "<p>Sometimes no option is perfect. Protect essentials first, compare real costs, and ask about verified help before accepting expensive debt. A payment plan may have fees; a credit card may charge interest; payday loans can be very costly. Do not delay a safety-critical repair simply to avoid spending.</p><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Response</th><th scope=\"col\">Benefit</th><th scope=\"col\">Trade-off</th></tr></thead><tbody><tr><td>Use accumulated savings</td><td>Avoid borrowing</td><td>Less cushion afterward</td></tr><tr><td>Cut nonessential spending</td><td>Reduce cash outflow</td><td>May not free cash immediately</td></tr><tr><td>Extra work</td><td>More income</td><td>Hours and timing uncertain</td></tr><tr><td>Ask about a payment plan</td><td>Spread the cost</td><td>Compare fees, terms and due dates</td></tr><tr><td>Borrow with a credit card</td><td>Potential immediate access</td><td>Interest and repayment risk</td></tr><tr><td>Payday loan</td><td>Fast access if eligible</td><td>Potentially very high costs</td></tr><tr><td>Verified assistance</td><td>May lower expense</td><td>Eligibility and availability vary</td></tr></tbody></table></div><p>Insurance may cover specified losses, subject to deductibles, exclusions and policy terms. Check coverage rather than assume it. For consumer help use <a href=\"https://www.consumerfinance.gov/consumer-tools/\" target=\"_blank\" rel=\"noopener noreferrer\">CFPB consumer tools</a>. In Colorado, <a href=\"https://www.211colorado.org/\" target=\"_blank\" rel=\"noopener noreferrer\">211 Colorado</a> can help locate community resources; assistance is not guaranteed.</p>",
        "fields": [
          {
            "id": "emergencyResponse",
            "label": "What if savings are not enough?",
            "type": "textarea",
            "hint": "Imagine the $900 necessary repair with only $200 already saved and no unallocated money this month. Identify the remaining gap. Choose a realistic first action and a backup; explain the costs, timing or risks. Do not assume extra hours, assistance or credit are guaranteed.",
            "frames": [
              "The remaining gap is…; I would first…",
              "If… is unavailable, I would consider… because the trade-off is…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "fundRoadmap",
        "title": "4 · Build a financial cushion",
        "intro": "<div class=\"notice\"><strong>Check your assumptions:</strong> If you revise earlier expenses or contributions, review these saved calculator inputs and record updated results before submitting.</div><p>Start with a realistic amount, then build toward several months of necessary expenses. A $500 or $1,000 starter cushion is a planning milestone, not a universal requirement. Estimate essentials such as rent, basic utilities, food, transportation, required debt payments and necessary insurance. Do not include retirement deposits or optional purchases. A sinking fund is separate and covers predictable bills.</p><p>Months to goal = (target − already saved) ÷ monthly contribution, rounded up. If the contribution is $0, no additional savings accumulate. Use an affordable contribution and assume no interest or withdrawals.</p>",
        "fields": [
          {
            "id": "d5FundTool",
            "label": "Emergency fund roadmap record",
            "type": "d5fund",
            "optional": true
          },
          {
            "id": "emergencyFundPlan",
            "label": "Build or rebuild my emergency fund.",
            "type": "textarea",
            "hint": "Use the roadmap above. Choose a realistic milestone, explain how you can fund the monthly contribution and name one action if you currently have no room to save. Do not count money that has not yet been saved.",
            "frames": [
              "My first target is… and I can set aside… each month.",
              "The timeline is…; if my contribution is not affordable, I would… because…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "finalPlan",
        "title": "5 · My final financial plan",
        "intro": "<div class=\"notice\"><strong>Start with your Day 3 budget.</strong> Use the highlighted copy button above the final table. Earlier edits do not replace your final budget automatically.</div><p>Use your own stress-test results to choose one recurring event and revise your monthly budget. The events were independent; do not add both recurring changes. Keep your original Day 3 work unchanged. A temporary income loss does not mean your pay is permanently lower. If the original plan was sound, defend it with numbers. If the plan cannot balance, explain what would need to change instead of pretending a gap is solved.</p><div class=\"scroll\"><table><thead><tr><th scope=\"col\">Decision</th><th scope=\"col\">Question to reconsider</th></tr></thead><tbody><tr><td>Housing</td><td>Could a roommate or different housing offer flexibility at renewal?</td></tr><tr><td>Transportation</td><td>Have you included repairs, fuel and insurance?</td></tr><tr><td>Food</td><td>What shopping habits reduce costs without waste?</td></tr><tr><td>Employment</td><td>Does income support your intended lifestyle?</td></tr><tr><td>Debt</td><td>Do payments limit flexibility?</td></tr><tr><td>Savings</td><td>Can you build an emergency fund and protect long-term goals?</td></tr></tbody></table></div>",
        "fields": [
          {
            "id": "emergencyScenario",
            "label": "Choose one recurring event for your final revised budget.",
            "type": "select",
            "options": [
              "$150/month rent increase",
              "$400/month take-home pay reduction"
            ],
            "hint": "After testing all three independent events, choose either the rent increase or the temporary income reduction for your final budget. This choice does not erase your other stress tests.",
            "optional": false
          },
          {
            "id": "revisedBudgetRows",
            "label": "My final monthly budget after the chosen recurring event",
            "type": "table",
            "hint": "Copy Day 3 amounts into blank rows. For rent: add $150 to your original monthly rent exactly once. For reduced pay: the display automatically subtracts $400 from your monthly take-home pay for three months; do not add it as an expense. Edit other rows to make the budget sustainable. Keep the $900 one-time repair out of this recurring budget. If you cannot balance it, explain the gap and realistic next steps rather than inventing money."
          },
          {
            "id": "longTermPlan",
            "label": "Defend your final plan.",
            "type": "textarea",
            "hint": "Name two budget changes (or explain why no change is needed), use dollar amounts, and explain how you will preserve essential bills, transportation, and future savings. If your plan is temporary, say what happens when normal pay returns.",
            "frames": [
              "I changed… from $… to $… because…",
              "My new balance is…; to protect… I will…"
            ],
            "optional": false
          },
          {
            "id": "finalReflection",
            "label": "Three habits I want my future self to remember.",
            "type": "textarea",
            "hint": "Write three brief practical habits. Refer to at least two numbers or findings from your own project. Consider housing, transport, groceries, debt, savings and consumer protection.",
            "frames": [
              "A habit I will use is…; my project showed…",
              "Because… costs… in my plan, I will… instead of…"
            ],
            "optional": false
          }
        ]
      },
      {
        "id": "quiz",
        "title": "6 · Cumulative review — 15 decisions",
        "intro": "<p>Complete all 15 questions for practice. Questions 1–5 are the existing recorded formative quiz (check all five together); questions 6–15 give immediate feedback and are saved as supplemental review. The five-question quiz accuracy is reported separately from the completion grade. The additional ten do not change the gradebook denominator. Review errors and try again before the unit test.</p><p>After reviewing feedback, go to Review and Submit. Once your project PDF is submitted in Google Classroom, finish missing unit work or study for the unit test. No additional early-finisher assignment.</p>",
        "fields": [
          {
            "id": "q1",
            "label": "What should a realistic monthly budget use as its starting point?",
            "type": "quiz",
            "options": [
              "The salary shown before payroll deductions",
              "Fixed bills but not flexible expenses",
              "Take-home pay and expected expenses",
              "The maximum amount available from a lender"
            ],
            "key": "C",
            "feedback": "Use actual take-home income and include fixed, flexible and irregular costs."
          },
          {
            "id": "q2",
            "label": "Annual vehicle registration costs $240. How much should you reserve per month?",
            "type": "quiz",
            "options": [
              "$20",
              "$12",
              "$24",
              "$240"
            ],
            "key": "A",
            "feedback": "$240 ÷ 12 = $20. A sinking fund prepares for a predictable bill."
          },
          {
            "id": "q3",
            "label": "A seller pressures you to pay today. What should you do before buying?",
            "type": "quiz",
            "options": [
              "Pay quickly to secure the limited-time discount",
              "Ask the seller whether the advertisement is accurate",
              "Trust the positive reviews posted on the seller's page",
              "Verify the seller and written terms independently"
            ],
            "key": "D",
            "feedback": "Pause and verify through independent, trusted sources."
          },
          {
            "id": "q4",
            "label": "You have emergency savings and need an unexpected necessary repair. What is a reasonable plan?",
            "type": "quiz",
            "options": [
              "Delay the necessary repair indefinitely to keep savings untouched",
              "Use needed savings and plan to rebuild them",
              "Borrow immediately without comparing available payment options",
              "Stop retirement contributions permanently to pay for the repair"
            ],
            "key": "B",
            "feedback": "Emergency savings are meant for unexpected necessary costs. Rebuild when you can."
          },
          {
            "id": "q5",
            "label": "Two car loans have different terms and payments. What should guide your choice?",
            "type": "quiz",
            "options": [
              "The longest available repayment term, regardless of interest",
              "The lowest monthly payment even if total costs are higher",
              "Total cost and the impact on your budget",
              "The dealer's preferred loan without comparing other offers"
            ],
            "key": "C",
            "feedback": "A smaller payment can hide a higher total cost; compare affordability and trade-offs."
          },
          {
            "id": "d5Practice1",
            "label": "Your take-home pay is $3,000 and expected monthly allocations are $2,950. What does the $50 show?",
            "type": "practice",
            "options": [
              "You have enough accumulated savings for emergencies.",
              "You have $50 of monthly flexibility.",
              "You can borrow $50 each month without paying interest.",
              "Your expenses will remain unchanged all year."
            ],
            "key": "B",
            "feedback": "A small monthly surplus is not the same as accumulated savings.",
            "optional": true
          },
          {
            "id": "d5Practice2",
            "label": "Groceries cost $120 every two weeks. What is the average monthly amount for a year?",
            "type": "practice",
            "options": [
              "$240",
              "$120",
              "$480",
              "$260"
            ],
            "key": "D",
            "feedback": "$120 × 26 ÷ 12 = $260.",
            "optional": true
          },
          {
            "id": "d5Practice3",
            "label": "At lease renewal your rent rises $150 each month. Your old budget has a $60 surplus. What is the new monthly balance before changes?",
            "type": "practice",
            "options": [
              "$90 deficit",
              "$150 surplus",
              "$60 deficit",
              "$210 surplus"
            ],
            "key": "A",
            "feedback": "$60 − $150 = −$90; solve the ongoing gap, not just one month's bill.",
            "optional": true
          },
          {
            "id": "d5Practice4",
            "label": "You lose $400 in monthly take-home pay for three months. Your normal surplus is $100. What total gap remains before changes or savings?",
            "type": "practice",
            "options": [
              "$400",
              "$1,200",
              "$900",
              "$300"
            ],
            "key": "C",
            "feedback": "The monthly gap is $300, so the three-month gap is $900.",
            "optional": true
          },
          {
            "id": "d5Practice5",
            "label": "A warehouse club's larger package costs less per ounce, but you expect half to spoil. What should you compare?",
            "type": "practice",
            "options": [
              "The advertised percentage discount on the larger package.",
              "Cost per ounce actually used.",
              "The number of packages displayed at the warehouse.",
              "The original price before the store's sale started."
            ],
            "key": "B",
            "feedback": "Waste can eliminate a lower unit-price advantage.",
            "optional": true
          },
          {
            "id": "d5Practice6",
            "label": "A membership costs $65 per year and would save you $5 per month on things you already buy, before other costs. What is the annual result?",
            "type": "practice",
            "options": [
              "$5 net cost",
              "$60 net savings",
              "$65 net savings",
              "$125 net cost"
            ],
            "key": "A",
            "feedback": "$5 × 12 = $60; $60 − $65 = −$5.",
            "optional": true
          },
          {
            "id": "d5Practice7",
            "label": "A creator earns a commission when you buy through a code. What is the best response?",
            "type": "practice",
            "options": [
              "Assume the product is poor quality because the creator earns money.",
              "Treat the recommendation as independent because the creator seems sincere.",
              "Buy immediately because the code makes the product a guaranteed bargain.",
              "Consider the incentive and compare independent information."
            ],
            "key": "D",
            "feedback": "Compensation matters when judging endorsements, but does not prove a product is bad.",
            "optional": true
          },
          {
            "id": "d5Practice8",
            "label": "A caller sounds like your sibling and urgently asks for money. What is the safest next action?",
            "type": "practice",
            "options": [
              "Send a small payment to see whether the emergency is real.",
              "Ask the caller to provide a new number you can contact.",
              "Call your sibling using a known number.",
              "Trust the voice if it sounds familiar and the caller knows details."
            ],
            "key": "C",
            "feedback": "AI can imitate voices; verify through a known independent channel.",
            "optional": true
          },
          {
            "id": "d5Practice9",
            "label": "You notice an unauthorized debit-card charge. What should you do first?",
            "type": "practice",
            "options": [
              "Contact your bank immediately through a trusted number.",
              "Wait until the next monthly statement to see if it clears.",
              "Place a credit freeze and assume the charge will be reversed.",
              "Report the merchant on social media before contacting the bank."
            ],
            "key": "A",
            "feedback": "Act quickly to protect existing account funds. A credit freeze does not stop existing-card fraud.",
            "optional": true
          },
          {
            "id": "d5Practice10",
            "label": "A credit report shows an account you never opened. Which response addresses new-account identity theft?",
            "type": "practice",
            "options": [
              "Cancel your debit card and wait for the credit report to update.",
              "Contact the issuer, freeze credit with all three bureaus and use IdentityTheft.gov.",
              "Pay the entire balance to remove the account from your credit history.",
              "Ask only one bureau to freeze all three reports, then stop monitoring."
            ],
            "key": "B",
            "feedback": "Dispute the fraudulent account, freeze separately at all three bureaus, and use the official recovery plan.",
            "optional": true
          }
        ]
      }
    ]
  ],
  "tables": {
    "housingCosts": {
      "id": "expense",
      "rows": [
        "electricity",
        "heatingGas",
        "waterSewer",
        "trash",
        "internet",
        "parking",
        "rentersInsurance",
        "otherFees"
      ],
      "columns": [
        {
          "key": "included",
          "label": "Included in rent?",
          "type": "select",
          "options": [
            "Yes",
            "No",
            "Unknown",
            "N/A"
          ]
        },
        {
          "key": "monthly",
          "label": "Full tenant bill / month ($)",
          "type": "number"
        },
        {
          "key": "share",
          "label": "Your monthly share ($)",
          "type": "number"
        }
      ]
    },
    "moveInCosts": {
      "id": "expense",
      "rows": [
        "firstRent",
        "securityDeposit",
        "applicationFees",
        "petDeposit",
        "utilitySetup",
        "moving",
        "other"
      ],
      "columns": [
        {
          "key": "amount",
          "label": "Your one-time cash needed ($)",
          "type": "number"
        }
      ]
    },
    "petCosts": {
      "id": "expense",
      "rows": [
        "petRent",
        "foodSupplies",
        "routineVet",
        "emergencyVet",
        "groomingOther"
      ],
      "columns": [
        {
          "key": "amount",
          "label": "Your monthly cost ($)",
          "type": "number"
        }
      ]
    },
    "groceryRows": {
      "min": 12,
      "columns": [
        {
          "key": "item",
          "label": "Product / food",
          "type": "text"
        },
        {
          "key": "package",
          "label": "Package size",
          "type": "text"
        },
        {
          "key": "quantity",
          "label": "Number of packages",
          "type": "number"
        },
        {
          "key": "price",
          "label": "Price per package ($)",
          "type": "number"
        }
      ],
      "total": "grocery"
    },
    "householdRows": {
      "id": "item",
      "rows": [
        "toiletPaper",
        "paperTowels",
        "wrapFoil",
        "foodStorage",
        "dishSoap",
        "laundry",
        "trashBags",
        "cleaning",
        "oralCare",
        "hairCare",
        "bodyCare",
        "deodorant",
        "otherHygiene",
        "pantry"
      ],
      "columns": [
        {
          "key": "price",
          "label": "Price of package ($)",
          "type": "number"
        },
        {
          "key": "months",
          "label": "Months it lasts",
          "type": "number"
        }
      ]
    },
    "mealPlan": {
      "id": "day",
      "rows": [
        "Mon",
        "Tue",
        "Wed",
        "Thu",
        "Fri",
        "Sat",
        "Sun"
      ],
      "columns": [
        {
          "key": "breakfast",
          "label": "Breakfast",
          "type": "text"
        },
        {
          "key": "lunch",
          "label": "Lunch",
          "type": "text"
        },
        {
          "key": "dinner",
          "label": "Dinner",
          "type": "text"
        },
        {
          "key": "snacksDrinks",
          "label": "Snacks / drinks",
          "type": "text"
        }
      ]
    },
    "eatingHabits": {
      "id": "meal",
      "rows": [
        "breakfast",
        "lunch",
        "dinner",
        "snacks",
        "drinks"
      ],
      "columns": [
        {
          "key": "foods",
          "label": "Typical foods / drinks",
          "type": "text"
        }
      ]
    },
    "restaurantComparison": {
      "id": "method",
      "rows": [
        "home",
        "pickup",
        "delivery"
      ],
      "columns": [
        {
          "key": "food",
          "label": "Meal ($)",
          "type": "number"
        },
        {
          "key": "tax",
          "label": "Tax ($)",
          "type": "number"
        },
        {
          "key": "deliveryFee",
          "label": "Delivery fee ($)",
          "type": "number"
        },
        {
          "key": "serviceFee",
          "label": "Service fee ($)",
          "type": "number"
        },
        {
          "key": "tip",
          "label": "Tip ($)",
          "type": "number"
        }
      ]
    },
    "loanComparison": {
      "id": "apr",
      "rows": [
        "4",
        "7",
        "12",
        "18"
      ],
      "columns": [
        {
          "key": "monthly",
          "label": "Monthly payment ($)",
          "type": "number"
        },
        {
          "key": "interest",
          "label": "Total interest ($)",
          "type": "number"
        },
        {
          "key": "totalPaid",
          "label": "Total paid incl. down payment ($)",
          "type": "number"
        }
      ],
      "computed": true
    },
    "termComparison": {
      "id": "term",
      "rows": [
        "36",
        "60",
        "72"
      ],
      "columns": [
        {
          "key": "monthly",
          "label": "Monthly payment ($)",
          "type": "number"
        },
        {
          "key": "interest",
          "label": "Total interest ($)",
          "type": "number"
        },
        {
          "key": "totalPaid",
          "label": "Total paid incl. down payment ($)",
          "type": "number"
        }
      ],
      "computed": true
    },
    "budgetRows": {
      "id": "expense",
      "rows": [
        "rent",
        "electricity",
        "heatingGas",
        "waterSewer",
        "trash",
        "internet",
        "parkingHousing",
        "rentersInsurance",
        "housingFees",
        "petRent",
        "petCare",
        "groceries",
        "restaurants",
        "delivery",
        "household",
        "carPayment",
        "carInsurance",
        "fuel",
        "maintenance",
        "repairReserve",
        "registration",
        "parkingTransport",
        "transit",
        "cellPhone",
        "healthInsurance",
        "medical",
        "studentLoan",
        "creditCard",
        "otherDebt",
        "clothing",
        "personalCare",
        "hobbies",
        "subscriptions",
        "entertainment",
        "childcareFamily",
        "giftsTravel",
        "otherIrregular",
        "emergencySavings",
        "retirement",
        "otherSavings",
        "other"
      ],
      "columns": [
        {
          "key": "amount",
          "label": "Monthly amount ($)",
          "type": "number"
        },
        {
          "key": "basis",
          "label": "Source / basis",
          "type": "select",
          "options": [
            "Research",
            "Day 1 research",
            "Estimate",
            "Payroll deduction — excluded",
            "N/A — zero"
          ]
        }
      ]
    },
    "adjustedBudgetRows": {
      "id": "expense",
      "rows": [
        "rent",
        "electricity",
        "heatingGas",
        "waterSewer",
        "trash",
        "internet",
        "parkingHousing",
        "rentersInsurance",
        "housingFees",
        "petRent",
        "petCare",
        "groceries",
        "restaurants",
        "delivery",
        "household",
        "carPayment",
        "carInsurance",
        "fuel",
        "maintenance",
        "repairReserve",
        "registration",
        "parkingTransport",
        "transit",
        "cellPhone",
        "healthInsurance",
        "medical",
        "studentLoan",
        "creditCard",
        "otherDebt",
        "clothing",
        "personalCare",
        "hobbies",
        "subscriptions",
        "entertainment",
        "childcareFamily",
        "giftsTravel",
        "otherIrregular",
        "emergencySavings",
        "retirement",
        "otherSavings",
        "other"
      ],
      "columns": [
        {
          "key": "amount",
          "label": "Revised monthly amount ($)",
          "type": "number"
        }
      ]
    },
    "revisedBudgetRows": {
      "id": "expense",
      "rows": [
        "rent",
        "electricity",
        "heatingGas",
        "waterSewer",
        "trash",
        "internet",
        "parkingHousing",
        "rentersInsurance",
        "housingFees",
        "petRent",
        "petCare",
        "groceries",
        "restaurants",
        "delivery",
        "household",
        "carPayment",
        "carInsurance",
        "fuel",
        "maintenance",
        "repairReserve",
        "registration",
        "parkingTransport",
        "transit",
        "cellPhone",
        "healthInsurance",
        "medical",
        "studentLoan",
        "creditCard",
        "otherDebt",
        "clothing",
        "personalCare",
        "hobbies",
        "subscriptions",
        "entertainment",
        "childcareFamily",
        "giftsTravel",
        "otherIrregular",
        "emergencySavings",
        "retirement",
        "otherSavings",
        "other"
      ],
      "columns": [
        {
          "key": "amount",
          "label": "After-event monthly amount ($)",
          "type": "number"
        }
      ]
    }
  },
  "labels": {
    "rent": "Rent (your share)",
    "electricity": "Electricity",
    "heatingGas": "Natural gas / heating",
    "waterSewer": "Water / sewer",
    "trash": "Trash",
    "internet": "Internet",
    "parkingHousing": "Home parking",
    "rentersInsurance": "Renters insurance",
    "housingFees": "Other housing fees",
    "petRent": "Pet rent",
    "petCare": "Pet care (food, vet, etc.)",
    "groceries": "Groceries",
    "restaurants": "Restaurant / pickup meals",
    "delivery": "Delivery (per meal)",
    "household": "Household supplies / toiletries",
    "carPayment": "Car loan payment",
    "carInsurance": "Auto insurance",
    "fuel": "Gas / fuel",
    "maintenance": "Routine maintenance",
    "repairReserve": "Car repair reserve",
    "registration": "Registration (annual ÷ 12)",
    "parkingTransport": "Work parking / tolls",
    "transit": "Transit / rideshare",
    "cellPhone": "Cell phone and device",
    "healthInsurance": "Health insurance (not payroll deducted)",
    "medical": "Medical, dental, vision, prescriptions",
    "studentLoan": "Student loan payment",
    "creditCard": "Credit card payment",
    "otherDebt": "Other debt",
    "clothing": "Clothing / shoes",
    "personalCare": "Haircuts / personal services",
    "hobbies": "Hobbies / gym",
    "subscriptions": "Streaming / app subscriptions",
    "entertainment": "Entertainment / social spending",
    "childcareFamily": "Childcare / family support",
    "giftsTravel": "Gifts / travel",
    "otherIrregular": "Other irregular expenses",
    "emergencySavings": "Emergency savings",
    "retirement": "Retirement investing (not payroll deducted)",
    "otherSavings": "Other savings goals",
    "other": "Other expenses",
    "firstRent": "First month's rent (your share)",
    "securityDeposit": "Refundable security deposit (your share)",
    "applicationFees": "Application / admin fees",
    "petDeposit": "Pet deposit (your share)",
    "utilitySetup": "Utility setup / deposits",
    "moving": "Moving expenses",
    "otherFees": "Other required housing fees",
    "foodSupplies": "Pet food / supplies",
    "routineVet": "Routine veterinary care reserve",
    "emergencyVet": "Emergency veterinary reserve",
    "groomingOther": "Grooming / other pet costs",
    "toiletPaper": "Toilet paper",
    "paperTowels": "Paper towels",
    "wrapFoil": "Plastic wrap / foil",
    "foodStorage": "Food storage bags / containers",
    "dishSoap": "Dish soap / dishwasher detergent",
    "laundry": "Laundry detergent",
    "trashBags": "Trash bags",
    "cleaning": "Cleaning supplies",
    "oralCare": "Toothpaste / toothbrush",
    "hairCare": "Shampoo / conditioner",
    "bodyCare": "Soap / body wash",
    "deodorant": "Deodorant",
    "otherHygiene": "Other hygiene supplies",
    "pantry": "Pantry basics (oil, spices, etc.)",
    "home": "Cook at home (per meal)",
    "pickup": "Pickup (per meal)",
    "breakfast": "Breakfast",
    "lunch": "Lunch",
    "dinner": "Dinner",
    "snacks": "Snacks",
    "drinks": "Drinks",
    "Mon": "Monday",
    "Tue": "Tuesday",
    "Wed": "Wednesday",
    "Thu": "Thursday",
    "Fri": "Friday",
    "Sat": "Saturday",
    "Sun": "Sunday"
  },
  "budgetIds": [
    "rent",
    "electricity",
    "heatingGas",
    "waterSewer",
    "trash",
    "internet",
    "parkingHousing",
    "rentersInsurance",
    "housingFees",
    "petRent",
    "petCare",
    "groceries",
    "restaurants",
    "delivery",
    "household",
    "carPayment",
    "carInsurance",
    "fuel",
    "maintenance",
    "repairReserve",
    "registration",
    "parkingTransport",
    "transit",
    "cellPhone",
    "healthInsurance",
    "medical",
    "studentLoan",
    "creditCard",
    "otherDebt",
    "clothing",
    "personalCare",
    "hobbies",
    "subscriptions",
    "entertainment",
    "childcareFamily",
    "giftsTravel",
    "otherIrregular",
    "emergencySavings",
    "retirement",
    "otherSavings",
    "other"
  ],
  "vocab": {
    "take-home pay": "Income remaining after payroll deductions.",
    "gross pay": "Pay before deductions.",
    "gross income": "Income before taxes and other deductions.",
    "payroll deductions": "Money withheld from a paycheck for taxes, benefits or other purposes.",
    "rent": "Payment to use a home or other property.",
    "utilities": "Services such as electricity, water and gas.",
    "lease": "A contract for renting property for a period of time.",
    "joint lease": "Rental agreement signed by multiple tenants, with obligations defined by its terms.",
    "tenant": "Person who rents property.",
    "landlord": "Person or business that rents property to a tenant.",
    "amenities": "Features or services included with a property.",
    "security deposit": "Money held to cover allowed damage or unpaid obligations, often refundable.",
    "refundable": "Able to be returned under stated conditions.",
    "pet rent": "Extra recurring rent for keeping an ordinary pet.",
    "cap": "An upper limit.",
    "recurring": "Happening repeatedly.",
    "irregular expenses": "Costs that do not occur every month.",
    "estimate": "Reasonable approximate amount, not a confirmed price.",
    "provisional": "Temporary until more information is available.",
    "benchmark": "Reference amount used for comparison or planning.",
    "plausible": "Reasonable and believable.",
    "assumptions": "Conditions or estimates used when exact facts are not known.",
    "trade-off": "Giving up one benefit to gain another.",
    "compare": "Examine similarities and differences.",
    "verify": "Check using reliable evidence.",
    "independent": "Not controlled by the seller or other interested party.",
    "source": "Where information comes from.",
    "rationale": "Reason for a decision.",
    "unit price": "Price per standard amount, such as an ounce or pound.",
    "portion": "Amount of food used for one serving.",
    "convenience": "Ease or time saved.",
    "nutrition": "Nutrients and nourishment from food.",
    "eligibility": "Meeting requirements for an offer.",
    "subscription": "A recurring payment for a service or product.",
    "renewal": "Starting a new period of an agreement.",
    "delivery fee": "Charge to bring an order to you.",
    "service fee": "Additional charge for using a service.",
    "trim": "Specific equipment or version of a car model.",
    "odometer": "Instrument measuring total distance driven.",
    "reliability": "How dependably a product works over time.",
    "fair purchase value": "Estimated reasonable price for a comparable purchase.",
    "trade-in value": "Estimated amount a dealer might credit for your old vehicle.",
    "title": "Legal record of vehicle ownership.",
    "VIN": "Vehicle identification number, unique to a vehicle.",
    "recall": "Request to reverse a transfer.",
    "vehicle-history report": "Recorded past events such as accidents or title changes; may be incomplete.",
    "mechanical inspection": "Physical examination of a specific car by a mechanic.",
    "warranty": "Promise to cover certain problems under stated conditions.",
    "as-is": "Generally sold in current condition without a seller warranty; legal exceptions may apply.",
    "preapproval": "Conditional financing decision made before purchase.",
    "out-the-door price": "Total purchase price including mandatory charges and tax.",
    "down payment": "Upfront amount paid toward a purchase.",
    "amount borrowed": "Principal financed after upfront payment.",
    "APR": "Annual percentage rate; annualized cost of borrowing including certain fees.",
    "loan term": "Length of time scheduled for repayment.",
    "interest": "Cost of borrowing money.",
    "MPG": "Miles traveled per gallon of fuel.",
    "maintenance": "Routine work to keep a car functioning.",
    "reserve": "Money set aside for a future cost.",
    "registration": "Required vehicle licensing/renewal.",
    "premium": "Price paid for insurance coverage.",
    "full coverage": "Common term for liability plus collision and comprehensive coverage; limits vary.",
    "fixed expenses": "Costs generally stable during a period.",
    "variable expenses": "Costs that change with use or choices.",
    "discretionary": "Optional spending rather than necessary obligations.",
    "surplus": "Money remaining after planned allocations.",
    "deficit": "Amount by which expenses exceed available income.",
    "allocations": "Amounts assigned to categories or purposes.",
    "resilience": "Ability to handle a setback.",
    "sustainable": "Able to continue over time.",
    "opportunity cost": "Value of the next-best alternative given up.",
    "persuasion": "Attempts to influence a decision.",
    "deferred interest": "Interest may be charged retroactively if promotional terms aren't met.",
    "scam": "Dishonest attempt to obtain money or information.",
    "consumer protection": "Rules and resources that help protect buyers.",
    "emergency fund": "Savings reserved for unexpected necessary costs.",
    "formative": "Practice used to identify learning needs.",
    "completion": "How much required work is answered, not how accurate it is.",
    "accuracy": "How correct an answer is.",
    "synthesis": "Combining evidence and ideas into a conclusion.",
    "evidence": "Information that supports a conclusion.",
    "financial flexibility": "Ability to adjust spending or respond to changes.",
    "long-term": "Over a relatively long period.",
    "annual": "Once a year or measured over a year.",
    "monthly": "Once a month or measured over a month.",
    "applicable": "Relevant in a particular situation.",
    "N/A": "Not applicable to your situation.",
    "fees": "Extra charges for a product or service.",
    "price claim": "A statement about the cost of an offer.",
    "FICA": "Payroll taxes supporting Social Security and Medicare.",
    "liability coverage": "Pays covered claims for harm you cause to others, up to the policy limits.",
    "collision coverage": "Pays for covered collision damage to your own car, generally after a deductible.",
    "comprehensive coverage": "Pays for covered non-collision losses such as hail, theft, vandalism or hitting an animal, generally after a deductible.",
    "deductible": "Amount you generally pay toward a covered loss before insurance pays its share.",
    "policy limits": "Maximum amounts the insurer will pay for covered claims under the policy.",
    "exclusions": "Losses or circumstances that the insurance policy does not cover.",
    "asking price": "Price the seller advertises or requests before additional charges.",
    "appraised value": "Estimated worth of a vehicle based on comparable sales, condition and other factors.",
    "pre-purchase inspection": "An independent mechanic's examination of a used car before the buyer commits.",
    "salvage title": "A title indicating a vehicle was declared a total loss or meets similar state-defined criteria.",
    "diagnostic codes": "Codes stored by a vehicle computer that may indicate faults.",
    "midpoint": "Number halfway between two values.",
    "identity theft": "Using another person's personal information without permission to commit fraud.",
    "data breach": "An incident in which private information is exposed or accessed without permission.",
    "multifactor authentication": "Using two or more types of proof to confirm your identity when signing in.",
    "credit freeze": "A free restriction on access to your credit report that makes most new-account fraud harder.",
    "fraud alert": "A free notice on a credit report asking creditors to take extra steps to verify identity.",
    "credit bureau": "A company that collects credit information and prepares credit reports.",
    "credit report": "A record of credit accounts and payment history.",
    "credit inquiry": "A record that someone requested access to your credit information.",
    "phishing": "A deceptive message designed to obtain information or access.",
    "compromised": "Exposed or no longer secure.",
    "unauthorized": "Done without permission.",
    "dispute": "Formally challenge information or a charge believed to be incorrect.",
    "fraudulent": "Dishonest or obtained through deception.",
    "recovery plan": "A sequence of actions to address damage and restore control.",
    "need": "Something necessary to meet basic living, safety, health or important responsibilities in the stated situation.",
    "want": "Something desirable beyond what is necessary in the stated situation.",
    "contractual obligations": "Payments or other responsibilities someone has agreed to under a contract.",
    "sinking fund": "Money set aside gradually for a predictable future expense.",
    "discretionary spending": "Spending that can be chosen or adjusted rather than required.",
    "priorities": "Things considered most important when making a decision.",
    "defend": "Support a choice with reasons or evidence.",
    "classification": "Grouping something according to its characteristics.",
    "structural": "Related to the larger underlying parts of a situation, rather than small details.",
    "opposite": "A contrasting or contrary choice.",
    "sustain": "Maintain something over time.",
    "predictable": "Expected to happen based on available information.",
    "bulk purchasing": "Buying a larger quantity at one time.",
    "spoilage": "Food becoming unusable before it is eaten.",
    "perishables": "Items that can spoil, such as fresh food.",
    "effective cost": "Actual price paid per amount used.",
    "price index": "A comparison number relative to a baseline.",
    "baseline": "Starting point used for comparison.",
    "break-even": "Point where savings equal costs.",
    "membership fee": "Amount paid for access to a service or store.",
    "comparable": "Similar enough to compare fairly.",
    "cash constraints": "Limits on money available now.",
    "consumption": "Amount actually used or eaten.",
    "warehouse club": "Membership store selling many goods in large packages.",
    "sponsored": "Paid for by a business or advertiser.",
    "automatic renewal": "A subscription continuing and charging again unless canceled.",
    "anchoring": "Using an initial reference price to influence judgment.",
    "scarcity": "Limited availability of something.",
    "urgency": "Pressure to act quickly.",
    "social proof": "Using other people’s choices to influence a decision.",
    "imposter": "Someone pretending to be another person or organization.",
    "generative AI": "Technology that creates new text, images, audio or video.",
    "voice cloning": "Artificial imitation of a person's voice.",
    "deepfake": "Artificially created or altered media that imitates a real person.",
    "authenticity": "Whether something is genuine.",
    "verify independently": "Confirm using a trusted source not supplied by the suspicious message.",
    "credentials": "Information used to access an account.",
    "one-time code": "Temporary number used to verify account access.",
    "recovery scam": "Fraud targeting a victim with false promises to recover losses.",
    "impersonation": "Pretending to be another person or organization.",
    "documentation": "Records or evidence kept for later use.",
    "aggregate": "Combined total.",
    "reported losses": "Money people said they lost in reports to an agency.",
    "red flags": "Warning signs that suggest potential danger.",
    "influencer": "Creator with an audience who may affect people's choices.",
    "affiliate commission": "Payment earned from a qualifying sale or referral.",
    "sponsorship": "Financial or other support in exchange for promotion.",
    "parasocial relationship": "One-sided sense of connection with a public figure.",
    "financial incentive": "A monetary reason to take an action.",
    "personalized algorithms": "Computer rules that tailor content to a user.",
    "targeted advertising": "Advertising selected for a particular audience.",
    "emotional spending": "Buying in response to feelings rather than a planned need.",
    "loyalty rewards": "Benefits earned for repeat purchases.",
    "free-shipping threshold": "Minimum purchase amount required for free delivery.",
    "payment framing": "Presenting a cost in a way that emphasizes a particular payment.",
    "disclosure": "Clear statement of a relevant relationship or fact.",
    "conversion rate": "Share of an audience that takes a desired action.",
    "independent reviews": "Evaluations not controlled by the seller.",
    "payment provider": "Company or financial institution handling a payment.",
    "authorized transaction": "Payment you approved.",
    "dispute process": "Steps to formally challenge a transaction.",
    "shopping strategy": "Plan for where, what and how much to buy.",
    "proceed": "Continue after confirming a request is safe.",
    "financial resilience": "Ability to handle a financial setback and recover.",
    "financial cushion": "Money available to handle unexpected costs.",
    "unallocated": "Not yet assigned to a spending or savings category.",
    "accumulated savings": "Money already saved, not future planned deposits.",
    "funding gap": "Amount still needed after available money is considered.",
    "one-time expense": "A cost paid once rather than regularly.",
    "temporary": "Lasting for a limited period.",
    "essential expenses": "Costs needed for basic living and obligations.",
    "milestone": "An intermediate target on the way to a larger goal.",
    "exclusion": "A situation or loss not covered by an insurance policy.",
    "repayment": "Paying back borrowed money."
  }
};
