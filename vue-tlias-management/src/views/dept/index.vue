<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { queryAllApi, addApi, queryByIdApi, updateApi, deleteByIdApi } from '@/api/dept'
import { ElMessage, ElMessageBox } from 'element-plus'

//查询
const search = async () => {
  const result = await queryAllApi();
  if (result.code) {
    deptList.value = result.data;
  }
}

//钩子函数
onMounted(() => { search(); })

const deptList = ref([])

//对话框显示
const dialogFormVisible = ref(false);

//对话框标题
const dialogFormTitle = ref('');

//部门对象
const dept = ref({ name: '' });

//新增部门函数
const adddept = () => {
  dept.value = { name: '' };
  dialogFormTitle.value = '新增部门';
  dialogFormVisible.value = true;
  //重置校验规则,清空之前错误
  if (deptFormRef.value) {
    deptFormRef.value.resetFields();
  }
}

//删除部门
const deleteById = async (id) => {
  ElMessageBox.confirm(
    '是否删除这个部门?',
    '提示',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  )
    .then(async () => {//确定
      const result = await deleteByIdApi(id);
      if (result.code) {
        ElMessage.success('删除成功');
        search();
      } else {
        ElMessage.error(result.msg);
      }
    })
    .catch(() => {//取消
      ElMessage({
        type: 'info',
        message: '取消删除',
      })
    })
}

//编辑部门函数
const edit = async (id) => {
  const result = await queryByIdApi(id);
  if (result.code) {
    dialogFormVisible.value = true;
    dialogFormTitle.value = '部门编辑';
    dept.value = result.data;
  }
}

//保存部门函数
const save = async () => {
  //表单校验
  if (!deptFormRef.value) return;
  deptFormRef.value.validate(async (valid) => {
    if (valid) {//通过
      let result = '';
      //有id进行修改操作
      if (dept.value.id) {
        result = await updateApi(dept.value);
      } else {
        result = await addApi(dept.value);
      }
      if (result.code) {//成功
        //提示信息
        ElMessage.success('操作成功');

        //关闭对话框
        dialogFormVisible.value = false;

        //重新更新查询
        search();
      } else {//失败
        ElMessage.error(result.msg);
      }
    }
    else {
      ElMessage.error("表单校验不通过")
    }
  });
}

//表单校验相关
const deptFormRef = ref();


const rules = ref({
  name: [
    { required: true, message: '请输入部门名称', trigger: 'blur' },
    { min: 2, max: 10, message: '部门名称长度应该为2到10位', trigger: 'blur' }
  ]
})

</script>

<template>
  <h1>部门管理</h1>
  <div class="container">
    <el-button type="primary" @click="adddept">+新增部门</el-button>
  </div>

  <!-- 表格 -->
  <div class="container">
    <el-table :data="deptList" border style="width: 100%">
      <el-table-column type="index" label="序号" width="50" />
      <el-table-column prop="name" label="部门名称" width="180" />
      <el-table-column prop="createTime" label="创建时间" width="180" />
      <el-table-column prop="updateTime" label="最后操作时间" width="180" />
      <el-table-column label="操作" width="min-content">
        <template #default="scope">
          <el-button type="primary" size="small" @click="edit(scope.row.id)"><el-icon>
              <EditPen />
            </el-icon>编辑</el-button>
          <el-button type="danger" size="small" @click="deleteById(scope.row.id)"><el-icon>
              <Delete />
            </el-icon>删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>

  <!-- Dialog对话框 -->
  <el-dialog v-model="dialogFormVisible" :title="dialogFormTitle" width="500px">
    <el-form :model="dept" :rules="rules" ref="deptFormRef">
      <el-form-item label="部门名称" label-width="100px" prop="name">
        <el-input v-model="dept.name" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="save">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>
.container {
  margin: 10px 10px;
}
</style>
