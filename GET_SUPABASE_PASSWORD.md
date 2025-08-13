# 🔐 Get Your Supabase Database Password

## Step-by-Step Instructions:

### 1. Open Supabase Dashboard
- Go to [https://supabase.com/dashboard](https://supabase.com/dashboard)
- Login to your account

### 2. Select Your Project
- Find your project: `jysnayxfzihuawypoqak` 
- Click on it to open the project dashboard

### 3. Get Database Password
- In the sidebar, click **Settings**
- Click **Database**
- Scroll down to **Connection string**
- Look for the connection string that starts with `postgresql://`
- Copy the password from the connection string (it's between `:` and `@`)

### 4. Update Your .env.local File
Replace this line in your `.env.local` file:
```
DATABASE_URL="postgresql://postgres.jysnayxfzihuawypoqak:YOUR_PASSWORD@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
```

With your actual password:
```
DATABASE_URL="postgresql://postgres.jysnayxfzihuawypoqak:YOUR_ACTUAL_PASSWORD_HERE@aws-0-us-east-1.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
```

### 5. Run Database Setup
Once you've updated the password, run:
```bash
./setup-db.sh
```

## Alternative: Manual Setup
If you prefer to run commands manually:

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed with initial data
npm run db:seed
```

## 🎉 After Setup
Your database will have:
- ✅ All tables created
- ✅ Sample quests and events
- ✅ Admin user (admin@hederaafricahacks.com / admin123)
- ✅ Sample users for testing

Then you can run `npm run dev` and everything will work!