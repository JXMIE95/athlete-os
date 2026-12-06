-- 001_initial_schema already creates the tables, ownership policies and signup trigger.
GRANT SELECT, INSERT, UPDATE, DELETE ON
  public.profiles, public.athletes, public.athlete_progress, public.check_ins, public.session_results
TO authenticated;
