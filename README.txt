REUNION HEADCOUNT - how to put it online

1. supabase.com -> New project (free).
2. Supabase -> SQL Editor -> paste everything from setup.sql -> Run.
3. Supabase -> Project Settings -> API. Copy:
     Project URL            -> SUPABASE_URL
     service_role key       -> SUPABASE_SERVICE_KEY   (keep this secret)
4. Upload this whole folder to a GitHub repository.
5. vercel.com -> Add New Project -> pick that repository.
6. Before deploying, open Environment Variables and add:
     SUPABASE_URL
     SUPABASE_SERVICE_KEY
     ADMIN_PASSWORD      (any password you choose)
7. Deploy.

Public form:  your-site.vercel.app
Admin page:   your-site.vercel.app/admin

To change the years, edit the BATCHES line in api/submit.js and api/list.js,
and the <option> lines in public/index.html.
