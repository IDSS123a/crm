# VALIDATION ENGINE v3.0
# Hard Validation Rules (Non-negotiable)

---

## ParentName
- Required
- Min length: 2

## ParentEmail
- Required
- Must match RFC5322 email regex

## ParentPhone
- Optional
- If provided: min 6 characters

## Country
- MUST be one of:
  - Bosnia and Herzegovina
  - Croatia
  - Serbia
  - Montenegro
  - Slovenia
  - Other

## Status
- firstContact
- visited
- qualified
- enrolled
- postponed
- rejected

## TuitionPlan
- MUST match TUITION_MATRIX.md
- MUST align with country classification

## ExtendedStay
- Checkbox ON → must accept numeric amount
- Checkbox OFF → amount must be empty string

---
