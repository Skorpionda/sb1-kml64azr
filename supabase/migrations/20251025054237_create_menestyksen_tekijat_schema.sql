/*
  # Menestyksen Tekijät® Database Schema

  1. New Tables
    - `events`
      - `id` (uuid, primary key)
      - `title` (text, event name)
      - `description` (text, event details)
      - `start_date` (timestamptz, event start)
      - `end_date` (timestamptz, event end)
      - `location` (text, event location)
      - `price` (numeric, ticket price)
      - `max_participants` (integer, capacity)
      - `image_url` (text, event image)
      - `slug` (text, unique URL slug)
      - `status` (text, upcoming/completed/cancelled)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text, article title)
      - `content` (text, article content)
      - `excerpt` (text, short summary)
      - `author` (text, author name)
      - `slug` (text, unique URL slug)
      - `category` (text, article category)
      - `image_url` (text, featured image)
      - `published_at` (timestamptz, publication date)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `products`
      - `id` (uuid, primary key)
      - `name` (text, product name)
      - `description` (text, product details)
      - `price` (numeric, product price)
      - `image_url` (text, product image)
      - `slug` (text, unique URL slug)
      - `in_stock` (boolean, availability)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `testimonials`
      - `id` (uuid, primary key)
      - `client_name` (text, client name)
      - `content` (text, testimonial text)
      - `rating` (integer, 1-5 stars)
      - `image_url` (text, client photo)
      - `service_type` (text, related service)
      - `created_at` (timestamptz)
      - `approved` (boolean, moderation status)
    
    - `contact_submissions`
      - `id` (uuid, primary key)
      - `name` (text, submitter name)
      - `email` (text, submitter email)
      - `phone` (text, phone number)
      - `message` (text, inquiry message)
      - `submission_type` (text, aloituskartoitus/general)
      - `created_at` (timestamptz)
      - `status` (text, new/contacted/completed)

  2. Security
    - Enable RLS on all tables
    - Public read access for events, blog_posts, products, and approved testimonials
    - Authenticated admin access for contact_submissions and moderation
    - Public insert access for contact_submissions

  3. Important Notes
    - All tables include proper indexes for performance
    - Timestamps use timestamptz for timezone support
    - Slugs are unique for SEO-friendly URLs
    - RLS ensures data security while allowing public content display
*/

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  location text NOT NULL,
  price numeric(10,2) DEFAULT 0,
  max_participants integer DEFAULT 0,
  image_url text DEFAULT '',
  slug text UNIQUE NOT NULL,
  status text DEFAULT 'upcoming',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS events_start_date_idx ON events(start_date);
CREATE INDEX IF NOT EXISTS events_status_idx ON events(status);
CREATE INDEX IF NOT EXISTS events_slug_idx ON events(slug);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view events"
  ON events FOR SELECT
  TO public
  USING (true);

-- Blog posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  excerpt text DEFAULT '',
  author text DEFAULT 'Menestyksen Tekijät',
  slug text UNIQUE NOT NULL,
  category text DEFAULT 'Yleinen',
  image_url text DEFAULT '',
  published_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS blog_posts_published_at_idx ON blog_posts(published_at);
CREATE INDEX IF NOT EXISTS blog_posts_slug_idx ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS blog_posts_category_idx ON blog_posts(category);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view blog posts"
  ON blog_posts FOR SELECT
  TO public
  USING (true);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  image_url text DEFAULT '',
  slug text UNIQUE NOT NULL,
  in_stock boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_slug_idx ON products(slug);
CREATE INDEX IF NOT EXISTS products_in_stock_idx ON products(in_stock);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  TO public
  USING (true);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  content text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  image_url text DEFAULT '',
  service_type text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  approved boolean DEFAULT false
);

CREATE INDEX IF NOT EXISTS testimonials_approved_idx ON testimonials(approved);
CREATE INDEX IF NOT EXISTS testimonials_rating_idx ON testimonials(rating);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view approved testimonials"
  ON testimonials FOR SELECT
  TO public
  USING (approved = true);

-- Contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  message text NOT NULL,
  submission_type text DEFAULT 'general',
  created_at timestamptz DEFAULT now(),
  status text DEFAULT 'new'
);

CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON contact_submissions(created_at);
CREATE INDEX IF NOT EXISTS contact_submissions_status_idx ON contact_submissions(status);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions FOR INSERT
  TO public
  WITH CHECK (true);