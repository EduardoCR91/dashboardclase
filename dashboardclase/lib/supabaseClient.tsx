import { createClient } from "@supabase/supabase-js"; 

const supabaseUrl = 'https://vtntmcqwkmccdnsovihi.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ0bnRtY3F3a21jY2Ruc292aWhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzODI5MTksImV4cCI6MjA3Nzk1ODkxOX0.cXfnPi0T7cEB1-e0kPyvROUAw1IIhKYYr7gSqD8KxqA';

export const supabase = createClient(supabaseUrl, supabaseKey);