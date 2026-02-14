
import { takeEvery, takeLatest, call, put, debounce, retry } from 'redux-saga/effects';
import { taskActions } from './taskSlice';
import { mockTaskApi } from './taskApi';

function* fetchTasks(): Generator<any, any, any> {
  try {
    // Implementing retry for resilience
    const response = yield retry(3, 1000, mockTaskApi.getTasks);
    yield put(taskActions.fetchTasksSuccess(response));
  } catch (error: any) {
    yield put(taskActions.taskError(error.message));
  }
}

function* fetchTaskById(action: any): Generator<any, any, any> {
  try {
    const response = yield call(mockTaskApi.getTaskById, action.payload);
    yield put(taskActions.fetchTaskByIdSuccess(response));
  } catch (error: any) {
    yield put(taskActions.taskError(error.message));
  }
}

function* handleCreateTask(action: any): Generator<any, any, any> {
  try {
    const response = yield call(mockTaskApi.createTask, action.payload);
    yield put(taskActions.createTaskSuccess(response));
  } catch (error: any) {
    yield put(taskActions.taskError(error.message));
  }
}

function* handleUpdateStatus(action: any): Generator<any, any, any> {
  try {
    const response = yield call(mockTaskApi.updateStatus, action.payload.id, action.payload.status);
    yield put(taskActions.updateTaskStatusSuccess(response));
  } catch (error: any) {
    yield put(taskActions.taskError(error.message));
  }
}

function* handleSearch(action: any): Generator<any, any, any> {
  // Logic to search could be server-side
  yield call(fetchTasks);
}

export function* taskSaga() {
  yield takeLatest(taskActions.fetchTasksRequest.type, fetchTasks);
  yield takeLatest(taskActions.fetchTaskByIdRequest.type, fetchTaskById);
  yield takeEvery(taskActions.createTaskRequest.type, handleCreateTask);
  yield takeLatest(taskActions.updateTaskStatusRequest.type, handleUpdateStatus);
  
  // Implementing debounce for search
  yield debounce(500, taskActions.setSearchQuery.type, handleSearch);
}
