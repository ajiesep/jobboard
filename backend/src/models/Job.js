import pool from "../config/database.js";

class Job {
  static async findAll(params) {
    try {
      let query = "SELECT id, name, job_position as \"jobPosition\", category, created_at as \"createdAt\" FROM jobs WHERE 1=1";
      const queryParams = [];
      let paramCount = 1;

      if (params.search) {
        query += ` AND (
          LOWER(name) LIKE $${paramCount} OR 
          LOWER(job_position) LIKE $${paramCount} OR 
          LOWER(category) LIKE $${paramCount}
        )`;
        queryParams.push(`%${params.search.toLowerCase()}%`);
        paramCount++;
      }

      if (params.category) {
        query += ` AND category = $${paramCount}`;
        queryParams.push(params.category);
        paramCount++;
      }

      if (params.order === "latest") {
        query += " ORDER BY created_at DESC";
      } else if (params.order === "az") {
        query += " ORDER BY job_position ASC";
      } else {
        query += " ORDER BY created_at DESC"; 
      }

      const limit = params.limit || 10;
      
      if (params.cursor) {
        const cursorQuery = `SELECT created_at FROM jobs WHERE id = $1`;
        const cursorResult = await pool.query(cursorQuery, [params.cursor]);
        
        if (cursorResult.rows.length > 0) {
          const cursorDate = cursorResult.rows[0].created_at;
          if (params.order === "latest") {
            query += ` AND created_at < $${paramCount}`;
            queryParams.push(cursorDate);
          } else {
            query += ` AND id > $${paramCount}`;
            queryParams.push(params.cursor);
          }
          paramCount++;
        }
      }

      query += ` LIMIT $${paramCount}`;
      queryParams.push(limit + 1); 

      const result = await pool.query(query, queryParams);
      const jobs = result.rows.map((row) => ({
        id: row.id.toString(),
        name: row.name,
        jobPosition: row.jobPosition,
        category: row.category,
        createdAt: row.createdAt.toISOString(),
      }));

      
      const hasMore = jobs.length > limit;
      const paginatedJobs = hasMore ? jobs.slice(0, limit) : jobs;
      const nextCursor = hasMore && paginatedJobs.length > 0
        ? paginatedJobs[paginatedJobs.length - 1].id
        : null;

      return {
        jobs: paginatedJobs,
        nextCursor,
        hasMore,
      };
    } catch (error) {
      console.error("Error in Job.findAll:", error);
      throw error;
    }
  }

  
  static async findById(id) {
    try {
      const query = `
        SELECT id, name, job_position as "jobPosition", category, created_at as "createdAt"
        FROM jobs 
        WHERE id = $1
      `;
      const result = await pool.query(query, [id]);

      if (result.rows.length === 0) {
        return null;
      }

      const row = result.rows[0];
      return {
        id: row.id.toString(),
        name: row.name,
        jobPosition: row.jobPosition,
        category: row.category,
        createdAt: row.createdAt.toISOString(),
      };
    } catch (error) {
      console.error("Error in Job.findById:", error);
      throw error;
    }
  }

  static async create(data) {
    try {
      const query = `
        INSERT INTO jobs (name, job_position, category)
        VALUES ($1, $2, $3)
        RETURNING id, name, job_position as "jobPosition", category, created_at as "createdAt"
      `;
      const values = [data.name, data.jobPosition, data.category];
      const result = await pool.query(query, values);

      const row = result.rows[0];
      return {
        id: row.id.toString(),
        name: row.name,
        jobPosition: row.jobPosition,
        category: row.category,
        createdAt: row.createdAt.toISOString(),
      };
    } catch (error) {
      console.error("Error in Job.create:", error);
      throw error;
    }
  }

  static async getCategories() {
    try {
      const query = "SELECT DISTINCT category FROM jobs ORDER BY category ASC";
      const result = await pool.query(query);
      return result.rows.map((row) => row.category);
    } catch (error) {
      console.error("Error in Job.getCategories:", error);
      throw error;
    }
  }
}

export default Job;


