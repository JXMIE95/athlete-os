CREATE UNIQUE INDEX IF NOT EXISTS session_results_user_result_id_unique ON public.session_results (user_id, (data->>'id'));
CREATE FUNCTION public.save_completed_session(p_result jsonb, p_progress jsonb) RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE uid uuid := auth.uid(); inserted integer;
BEGIN
 IF uid IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 IF coalesce(p_result->>'id','') = '' OR jsonb_typeof(p_progress) IS DISTINCT FROM 'object' OR jsonb_typeof(p_result) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'Invalid session payload'; END IF;
 INSERT INTO public.session_results(user_id,data,completed_at) VALUES(uid,p_result,(p_result->>'completedAt')::timestamptz) ON CONFLICT (user_id,(data->>'id')) DO NOTHING;
 GET DIAGNOSTICS inserted = ROW_COUNT;
 IF inserted = 0 THEN RETURN false; END IF;
 INSERT INTO public.athlete_progress(user_id,data,updated_at) VALUES(uid,p_progress,now()) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at;
 RETURN true;
END; $$;
REVOKE ALL ON FUNCTION public.save_completed_session(jsonb,jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.save_completed_session(jsonb,jsonb) TO authenticated;
