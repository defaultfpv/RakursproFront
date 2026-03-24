<script setup>
    const props = defineProps({
      modelValue: { type: String, default: '' },
      label:       String,
      maxlength:   Number,
      placeholder: String,
      required:    Boolean
    })
    
    const emit = defineEmits(['update:modelValue'])
    
    const innerValue = computed({
      get: () => props.modelValue,
      set: (val) => emit('update:modelValue', val)
    })
</script>
<template>
  <div class="textarea-field fc">
    <label v-if="label" class="label-textarea">{{ label }} <span v-if="maxlength">({{ modelValue.length }} / {{ maxlength }})</span></label>
    <textarea
      v-model="innerValue"
      :maxlength="maxlength"
      :placeholder="placeholder"
      :required="required"
      rows="4"
      class="form-textarea"
    />
  </div>
</template>
<style scoped>
.form-textarea {
  background-color: antiquewhite;
  margin-top: 4px;
}
.label-textarea {
  color: #9c3f00;
  font-weight: 600;
}
</style>
