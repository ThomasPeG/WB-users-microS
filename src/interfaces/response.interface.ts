export interface Response {
  access_token: string | null;
  data: any
              // {user: User} | 
              // {users: User[]} | 
              // {job: Job} |
              // {jobs: Job[]}|
              // {employee: Employee}|
              // {employees: Employee[]}|
              // {education: Education}|
              // {education: Education[]}|
              // {experience: Experience}|
              // {experience: Experience[]};
  message: string;
}
