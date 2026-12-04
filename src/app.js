import { association } from './common/config/association.js';
import { connectToDatabase } from './common/config/database.js';
import { globalErrorHandler } from './common/middleware/globalErrorHandler.js';
import { userRouter } from './modules/users/user.controller.js';
import categoryRouter from './modules/categories/category.controller.js';
import { taskRouter } from './modules/tasks/task.controller.js';
export const bootstrap = async (app,express) => {
  app.use(express.json());
    await connectToDatabase();
      association();
      app.use(userRouter);
      app.use(categoryRouter);
      app.use(taskRouter);

    app.use(globalErrorHandler);
}