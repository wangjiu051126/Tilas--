import request from "@/utils/request";

//根据条件查询员工数据
export const queryAllApi = (name, gender, begin, end, page, pageSize) =>
  request.get(
    `/emps?name=${name}&gender=${gender}&begin=${begin}&end=${end}&page=${page}&pageSize=${pageSize}`
  );

//新增
export const addApi = (emp) => request.post("/emps", emp);

//页面回显
export const queryByIdApi = (id) => request.get(`/emps/${id}`);

//修改
export const updateApi = (emp) => request.put("/emps", emp);

//删除
export const deleteApi = (ids) => request.delete(`/emps?ids=${ids}`);
