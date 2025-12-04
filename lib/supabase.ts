import 'react-native-url-polyfill/auto';
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = 'https://fpsgpfmneippwmjawcyi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZwc2dwZm1uZWlwcHdtamF3Y3lpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MjMwMzIsImV4cCI6MjA4MDM5OTAzMn0.BLpLxIZSkX4X352Bfd-uY9IGncdZNB6F0PLLNvUY4HY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
