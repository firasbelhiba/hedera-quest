# Database Setup Instructions

## Supabase Configuration

1. **Get your Supabase database password:**
   - Go to your Supabase project dashboard
   - Navigate to Settings > Database
   - Copy the database password from the connection string

2. **Update your .env.local file:**
   - Replace `YOUR_PASSWORD` in the DATABASE_URL with your actual database password
   - The DATABASE_URL should look like:
   ```
   DATABASE_URL="postgresql://postgres.jysnayxfzihuawypoqak:YOUR_ACTUAL_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
   ```

3. **Run the database migration:**
   ```bash
   npx prisma db push
   ```

4. **Generate the Prisma client:**
   ```bash
   npx prisma generate
   ```

5. **Seed the database with initial data (optional):**
   ```bash
   npm run db:seed
   ```

## Troubleshooting

If you get connection errors:
- Make sure your Supabase project is active
- Verify the database password is correct
- Check that your IP is allowed in Supabase (or disable IP restrictions)
- Ensure the connection string format is correct

## Next Steps

After successful database setup:
- Admin panel will be able to create/edit quests and events
- User registration and authentication will work
- Quest submissions and badges will be stored properly