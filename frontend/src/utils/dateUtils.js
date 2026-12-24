export function startOfDay(date){
    const result = new Date(date);

    result.setHours(0, 0, 0, 0);

    return result;
}

export function getToday(){
    return startOfDay(new Date());
}

export function isOverdue(dueDate){
    const today = getToday();
    const due = startOfDay(dueDate);

    return due < today;
}

export function isDueToday(dueDate){
    const today = getToday();
    const due = startOfDay(dueDate);

    return due.getTime() === today.getTime();
}

export function isDueWithinDays(dueDate, days){
    const today = getToday();
    const due = startOfDay(dueDate);

    const difference = due.getTime() - today.getTime();

    const millisecondsPerDay =
        1000 * 60 * 60 * 24;

    const daysAway = difference / millisecondsPerDay;

    return daysAway >= 0 && daysAway <= days;
}

export function getDeadlineLabel(dueDate){
    if(isOverdue(dueDate)){
        return "Overdue";
    }

    if(isDueToday(dueDate)){
        return "Due Today";
    }

    if(isDueWithinDays(dueDate, 1)){
        return "Due tomorrow";
    }

    for(let days = 2; days <= 7; days ++){
        if(isDueWithinDays(dueDate, days)){
            return `Due in ${days} days`;
        }
    }

    return `Due ${dueDate}`;
}

export function isToday(dateString){
    const date = new Date(dateString);
    const today = new Date();

    return (
        date.getFullYear() === today.getFullYear() &&
        date.getMonth() === today.getMonth() &&
        date.getDate() === today.getDate()
    );
}

export function isThisWeek(dateString){
    const date = new Date(dateString);
    const today = new Date();

    const day = today.getDay();

    const startOfWeek = new Date(today);

    startOfWeek.setDate(today.getDate() - day);
    startOfWeek.setHours(0, 0, 0, 0);

    return date >= startOfWeek && date <= today;
}