DROP POLICY IF EXISTS "Authenticated can create organizations" ON public.organizations;

CREATE OR REPLACE FUNCTION public.create_organization(_name text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _uid uuid := auth.uid();
  _org uuid;
  _clean text := btrim(coalesce(_name, ''));
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;
  IF length(_clean) < 1 OR length(_clean) > 100 THEN
    RAISE EXCEPTION 'Workspace name must be 1-100 characters';
  END IF;
  IF EXISTS (SELECT 1 FROM organization_members WHERE user_id = _uid AND role = 'admin') THEN
    RAISE EXCEPTION 'You already administer a workspace';
  END IF;
  INSERT INTO organizations (name) VALUES (_clean) RETURNING id INTO _org;
  INSERT INTO organization_members (organization_id, user_id, role) VALUES (_org, _uid, 'admin');
  UPDATE profiles SET organization_id = _org WHERE user_id = _uid;
  RETURN _org;
END;
$$;

REVOKE ALL ON FUNCTION public.create_organization(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_organization(text) TO authenticated;