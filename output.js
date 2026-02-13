var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
function addTask(tasks, description, title) {
    if (description === void 0) { description = ""; }
    var newTask = __assign(__assign({ id: tasks.length + 1, title: title, isCompleted: false }, (description && { description: description })), { priority: description ? "medium" : "low" });
    return __spreadArray(__spreadArray([], tasks, true), [newTask], false);
}
// const toggleTaskStatuss = (tasks:Task[],id:number):Task[] => {
//     return tasks.filter(tsk => 
//         tsk.id == id ? tsk.isCompleted = !tsk.isCompleted 
//         :tsk
//     );
// }
var toggleTaskStatuss = function (tasks, id) {
    return tasks.map(function (tsk) {
        return tsk.id == id && tsk.description ? __assign(__assign({}, tsk), { isCompleted: !tsk.isCompleted, priority: tsk.description.length > 8 ? "high" : "medium" }) : tsk;
    });
};
var myTask = [];
myTask = addTask(myTask, "not bad", "first-task");
myTask = addTask(myTask, "", "second-task");
myTask = addTask(myTask, " task is too hard", "third-task");
console.log("added task :", myTask);
myTask = toggleTaskStatuss(myTask, 3);
// myTask = toggleTaskStatuss(myTask,1);
console.log("toggled Task :", myTask);
