-- Apply once in the Supabase SQL editor after rotating the exposed service-role key.
-- This migration removes legacy permissive policies and requires all access to pass
-- through the authenticated server API, which uses the service_role credential.

BEGIN;

ALTER TABLE IF EXISTS public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.quote_comments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can view bookings" ON public.bookings;
DROP POLICY IF EXISTS "Anyone can insert bookings" ON public.bookings;
DROP POLICY IF EXISTS "Anyone can update bookings" ON public.bookings;
DROP POLICY IF EXISTS "Anyone can delete bookings" ON public.bookings;

DROP POLICY IF EXISTS "Anyone can view events" ON public.events;
DROP POLICY IF EXISTS "Anyone can insert events" ON public.events;
DROP POLICY IF EXISTS "Anyone can update events" ON public.events;
DROP POLICY IF EXISTS "Anyone can delete events" ON public.events;
DROP POLICY IF EXISTS "Events are viewable by everyone" ON public.events;
DROP POLICY IF EXISTS "Events are insertable by authenticated users" ON public.events;
DROP POLICY IF EXISTS "Events are updatable by authenticated users" ON public.events;
DROP POLICY IF EXISTS "Events are deletable by authenticated users" ON public.events;

DROP POLICY IF EXISTS "Anyone can view portfolio" ON public.portfolio;
DROP POLICY IF EXISTS "Anyone can insert portfolio" ON public.portfolio;
DROP POLICY IF EXISTS "Anyone can update portfolio" ON public.portfolio;
DROP POLICY IF EXISTS "Anyone can delete portfolio" ON public.portfolio;
DROP POLICY IF EXISTS "Public read access" ON public.portfolio;
DROP POLICY IF EXISTS "Admin write access" ON public.portfolio;

DROP POLICY IF EXISTS "Anyone can manage quotes" ON public.quotes;
DROP POLICY IF EXISTS "Anyone can manage quote comments" ON public.quote_comments;

REVOKE ALL ON TABLE public.bookings, public.events, public.portfolio, public.quotes, public.quote_comments FROM anon, authenticated;

COMMIT;
