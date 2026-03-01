import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(timezone);

export const DATE_FORMATS = {
  DATE: "DD MMM YYYY",
  DATE_TIME: "DD MMM YYYY, hh:mm A",
  TIME: "hh:mm A",
  ISO: "YYYY-MM-DD",
};

export const DATE_DISPLAY_TYPE = {
  DATE: "date",
  DATE_TIME: "dateTime",
  TIME: "time",
  RELATIVE: "relative",
  SMART: "smart",
};

export const formatDate = (
  date,
  { type = DATE_DISPLAY_TYPE.DATE_TIME, showTime = true, timezone: tz } = {},
) => {
  if (!date) return "";

  let d = tz ? dayjs(date).tz(tz) : dayjs(date);

  switch (type) {
    case DATE_DISPLAY_TYPE.DATE:
      return d.format(DATE_FORMATS.DATE);

    case DATE_DISPLAY_TYPE.TIME:
      return d.format(DATE_FORMATS.TIME);

    case DATE_DISPLAY_TYPE.RELATIVE:
      return d.fromNow();

    case DATE_DISPLAY_TYPE.SMART: {
      const diffInHours = dayjs().diff(d, "hour");
      const diffInDays = dayjs().diff(d, "day");

      if (diffInHours < 24) return d.fromNow();
      if (diffInDays < 7) return d.format("ddd, hh:mm A");
      return d.format(DATE_FORMATS.DATE);
    }

    case DATE_DISPLAY_TYPE.DATE_TIME:
    default:
      return showTime
        ? d.format(DATE_FORMATS.DATE_TIME)
        : d.format(DATE_FORMATS.DATE);
  }
};

export const getRelativeTime = (date) => {
  if (!date) return "";
  return dayjs(date).fromNow();
};

export const isToday = (date) => {
  return dayjs(date).isSame(dayjs(), "day");
};

export const isYesterday = (date) => {
  return dayjs(date).isSame(dayjs().subtract(1, "day"), "day");
};

export const isSameWeek = (date) => {
  return dayjs(date).isSame(dayjs(), "week");
};

export const addDays = (date, days) => {
  return dayjs(date).add(days, "day").toDate();
};

export const subtractDays = (date, days) => {
  return dayjs(date).subtract(days, "day").toDate();
};

export const diffInDays = (date1, date2) => {
  return dayjs(date1).diff(dayjs(date2), "day");
};

export const diffInHours = (date1, date2) => {
  return dayjs(date1).diff(dayjs(date2), "hour");
};

export const toISODate = (date) => {
  return dayjs(date).format(DATE_FORMATS.ISO);
};
