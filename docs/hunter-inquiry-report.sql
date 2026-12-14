-- Production Hunter inquiry reporting only. An inquiry does not confirm enrollment.
-- The owner verified lead #33 as controlled QA ($249, Jan 2, 2027, acknowledged).
-- Keep the original submission intact and omit it from genuine inquiry totals.
SELECT count(*) AS hunter_inquiries_excluding_qa
FROM lead_submissions
WHERE form_type = 'contact'
  AND program = 'Hunter Final Intensive'
  AND id <> 33;
