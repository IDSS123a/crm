📌 1. RULEBOOK.md (v3.0)
# IDSS RULEBOOK v3.0
## Military-Grade Software Governance Protocol
## Applies to: Windsurf Junior Developer
## Enforcement: STRICT – Zero Deviations

---

# 1. PURPOSE
Ovaj Rulebook predstavlja APSOLUTNI zakon nad svim aktivnostima Junior Developera.  
Nijedna akcija se ne smije izvesti izvan ovih pravila.

---

# 2. CORE PRINCIPLES
1. ❗NO GUESSING — Developer MUST NOT improvise.
2. ❗NO SILENT FIXES — Developer MUST NOT popravljati ništa na svoju ruku.
3. ❗STRICT COMPLIANCE — Svi koraci se izvode prema EXECUTION-PROTOCOL.md.
4. ❗ZERO TOLERANCE — Kršenje pravila se tretira kao SYSTEM BREACH.

---

# 3. DATA SOURCES
Jedini važeći izvori ISTINE u projektu su:

1. TUITION_MATRIX.md v3.0  
2. VALIDATION-ENGINE.md v3.0  
3. Google Sheets struktura koju definira Master:
   - Users
   - Leads
   - Campaigns
   - Logs

Sve cijene, pravila, logika i kalkulacije moraju biti IDENTIČNE izvorima.

---

# 4. CORE LOGIC DEFINITIONS (MANDATORY)
## 4.1 COUNTRY CLASSIFICATION


IF Country === "Bosnia and Herzegovina" → DOMESTIC
ELSE → FOREIGN


## 4.2 TUITION PLAN RULES
- Cijene moraju odgovarati TUITION_MATRIX.md
- Razredi su podijeljeni u:
  - **I–IV**
  - **V–IX**

## 4.3 REVENUE LOGIC


plannedRevenue = tuitionPlanPrice + extendedStayAmount


## 4.4 EXTENDED STAY
- Checkbox ON → extendedStay=true  
- Checkbox OFF → extendedStay=false AND extendedStayAmount=""

---

# 5. CRUD RULES (MANDATORY)
### Add Lead
- ID: `lead_${timestamp}`
- MUST NOT generate duplicates
- MUST sync 100% to Google Sheets

### Update Lead
- MUST update existing row
- MUST NEVER create a new row
- MUST obey revenue rules

### Delete Lead
- MUST send `{ id: leadId }`
- MUST delete the correct row

---

# 6. NON-NEGOTIABLE WORKFLOW
Developer MUST obey:

➡ EXECUTION-PROTOCOL.md  
➡ CHECKLIST.md  
➡ TEST-SCENARIOS.md  

Prije IKAKVE izmjene → Checklist.  
Prije IKAKVOG commita → Test scenariji.  
Prije IKAKVOG deploya → Finalna verifikacija.

---

# 7. MASTER FIX-PROTOCOL (FIX-01 → FIX-06)

### FIX-01 — ExtendedStay Sync Bug  
### FIX-02 — Tuition Plan Fallback Bug  
### FIX-03 — Delete Sync Bug  
### FIX-04 — Country Classifier Bug  
### FIX-05 — Revenue Recalc Bug  
### FIX-06 — Sheets ↔ Form Consistency Audit  

Developer ne smije kreirati nove FIX-ove.  
FIX-ovi se aktiviraju SAMO ako ih Master odobri.

---

# 8. VERSION CONTROL LAW
- Svaka izmjena mora imati DIFF-LOG
- Svaka fix sekvenca mora imati FIX-REPORT
- Nijedna izmjena se NE SMIJE desiti bez Mastera

---

# 9. FINAL CLAUSE
Ako nešto nije u Rulebook-u → **ZABRANJENO JE**.