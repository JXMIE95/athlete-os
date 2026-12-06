CREATE FUNCTION public.save_completed_session(p_result jsonb,p_progress jsonb,p_expected_progress jsonb) RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); current_progress jsonb;
BEGIN
 IF uid IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 SELECT data INTO current_progress FROM public.athlete_progress WHERE user_id=uid FOR UPDATE;
 IF EXISTS (SELECT 1 FROM public.session_results WHERE user_id=uid AND data->>'id'=p_result->>'id') THEN RETURN false; END IF;
 IF current_progress IS DISTINCT FROM p_expected_progress THEN RAISE EXCEPTION 'Training progress changed; reload before saving' USING ERRCODE='40001'; END IF;
 RETURN public.save_completed_session(p_result,p_progress);
END; $$;
REVOKE ALL ON FUNCTION public.save_completed_session(jsonb,jsonb,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.save_completed_session(jsonb,jsonb,jsonb) TO authenticated;
