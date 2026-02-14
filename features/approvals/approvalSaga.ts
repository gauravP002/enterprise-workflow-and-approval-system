
import { takeLatest, call, put } from 'redux-saga/effects';
import { approvalActions } from './approvalSlice';
import { taskActions } from '../tasks/taskSlice';
import { mockTaskApi } from '../tasks/taskApi';

function* fetchPending() {
  try {
    const tasks: any[] = yield call(mockTaskApi.getTasks);
    yield put(approvalActions.fetchPendingApprovalsSuccess(tasks.filter((t: any) => t.status === 'SUBMITTED')));
  } catch (e: any) {
    yield put(approvalActions.approvalFailure(e.message));
  }
}

function* handleApprove(action: any) {
  try {
    yield call(mockTaskApi.updateStatus, action.payload.taskId, 'APPROVED');
    yield put(approvalActions.approvalComplete(action.payload.taskId));
    yield put(taskActions.fetchTasksRequest()); // Refresh general task list
  } catch (e: any) {
    yield put(approvalActions.approvalFailure(e.message));
  }
}

function* handleReject(action: any) {
  try {
    yield call(mockTaskApi.updateStatus, action.payload.taskId, 'REJECTED');
    yield put(approvalActions.approvalComplete(action.payload.taskId));
    yield put(taskActions.fetchTasksRequest());
  } catch (e: any) {
    yield put(approvalActions.approvalFailure(e.message));
  }
}

export function* approvalSaga() {
  yield takeLatest(approvalActions.fetchPendingApprovalsRequest.type, fetchPending);
  yield takeLatest(approvalActions.approveTaskRequest.type, handleApprove);
  yield takeLatest(approvalActions.rejectTaskRequest.type, handleReject);
}
