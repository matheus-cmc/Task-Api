import { TasksService } from './tasks.service';
export declare class TasksController {
    private readonly taskService;
    constructor(taskService: TasksService);
    findAllTask(): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    })[], import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../task.schema").Task, "find", {}>;
    findOneTask(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../task.schema").Task, "findOne", {}>;
    createTask(data: any): Promise<import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    updateTask(id: string, data: any): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../task.schema").Task, "findOneAndUpdate", {}>;
    deleteTask(id: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null, import("mongoose").Document<unknown, {}, import("../task.schema").Task, {}, import("mongoose").DefaultSchemaOptions> & import("../task.schema").Task & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("../task.schema").Task, "findOneAndDelete", {}>;
}
