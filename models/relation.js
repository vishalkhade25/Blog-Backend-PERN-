// After: drizzle-orm@rc (RQB v2)
import { defineRelations } from 'drizzle-orm';
import blogTable from './blog.model.js';
import usersTable from './user.model.js';

const relations = defineRelations({users : usersTable, blogs : blogTable},(r) => ({
    users : {
        blogs : r.many.blogs(),
    },
    blogs : {
        author : r.one.users({
            from : r.blogs.userId,
            to : r.users.id,
        })
    }
}))

export default relations;