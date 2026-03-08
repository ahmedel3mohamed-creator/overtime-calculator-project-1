package com.shoman.overtime

import android.app.DatePickerDialog
import android.os.Bundle
import android.view.LayoutInflater
import android.widget.ArrayAdapter
import android.widget.EditText
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.shoman.overtime.adapters.OvertimeAdapter
import com.shoman.overtime.databinding.ActivityMainBinding
import com.shoman.overtime.db.DatabaseHelper
import com.shoman.overtime.models.OvertimeRecord
import com.shoman.overtime.utils.CalculationEngine
import com.shoman.overtime.utils.SalaryManager
import java.text.SimpleDateFormat
import java.util.*

class MainActivity : AppCompatActivity() {
    private lateinit var binding: ActivityMainBinding
    private lateinit var dbHelper: DatabaseHelper
    private lateinit var adapter: OvertimeAdapter
    private lateinit var salaryManager: SalaryManager
    private val calendar = Calendar.getInstance()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        dbHelper = DatabaseHelper(this)
        salaryManager = SalaryManager(this)

        setupUI()
        loadData()
    }

    private fun setupUI() {
        // Day Spinner
        val days = arrayOf("السبت", "الاحد", "الاثنين", "الثلاثاء", "الاربعاء", "الخميس", "الجمعة")
        val dayAdapter = ArrayAdapter(this, android.R.layout.simple_dropdown_item_1line, days)
        binding.spinnerDay.setAdapter(dayAdapter)
        binding.spinnerDay.setText(days[0], false)

        // Type Spinner
        val types = arrayOf("عادي", "نهاري", "ليلي", "عطلات")
        val typeAdapter = ArrayAdapter(this, android.R.layout.simple_dropdown_item_1line, types)
        binding.spinnerType.setAdapter(typeAdapter)
        binding.spinnerType.setText(types[0], false)

        // Date Picker
        val dateSetListener = DatePickerDialog.OnDateSetListener { _, year, month, day ->
            calendar.set(Calendar.YEAR, year)
            calendar.set(Calendar.MONTH, month)
            calendar.set(Calendar.DAY_OF_MONTH, day)
            updateDateLabel()
        }

        binding.etDate.setOnClickListener {
            DatePickerDialog(this, dateSetListener, calendar.get(Calendar.YEAR), calendar.get(Calendar.MONTH), calendar.get(Calendar.DAY_OF_MONTH)).show()
        }
        updateDateLabel()

        // Recycler View
        adapter = OvertimeAdapter(mutableListOf()) { record ->
            dbHelper.deleteRecord(record.id)
            loadData()
            Toast.makeText(this, "تم حذف السجل", Toast.LENGTH_SHORT).show()
        }
        binding.recyclerView.layoutManager = LinearLayoutManager(this)
        binding.recyclerView.adapter = adapter

        // Listeners
        binding.btnEditSalary.setOnClickListener { showEditSalaryDialog() }
        binding.btnAddRecord.setOnClickListener { addRecord() }
        binding.btnClearAll.setOnClickListener { showClearAllDialog() }
    }

    private fun updateDateLabel() {
        val myFormat = "yyyy-MM-dd"
        val sdf = SimpleDateFormat(myFormat, Locale.US)
        binding.etDate.setText(sdf.format(calendar.time))
    }

    private fun loadData() {
        val salary = salaryManager.getSalary()
        binding.tvSalary.text = String.format("%.2f جنيه", salary)

        val hourlyRate = CalculationEngine.calculateHourlyRate(salary)
        binding.tvHourlyRate.text = String.format("%.2f جنيه", hourlyRate)

        val records = dbHelper.getAllRecords()
        adapter.updateList(records)

        val total = records.sumOf { it.amount }
        binding.tvTotalAmount.text = String.format("%.2f جنيه", total)
    }

    private fun addRecord() {
        val hoursStr = binding.etHours.text.toString()
        if (hoursStr.isEmpty()) {
            Toast.makeText(this, "يرجى إدخال عدد الساعات", Toast.LENGTH_SHORT).show()
            return
        }

        val hours = hoursStr.toDouble()
        val day = binding.spinnerDay.text.toString()
        val date = binding.etDate.text.toString()
        val type = binding.spinnerType.text.toString()
        
        val hourlyRate = CalculationEngine.calculateHourlyRate(salaryManager.getSalary())
        val amount = CalculationEngine.calculateAmount(hourlyRate, hours, type)

        val record = OvertimeRecord(day = day, date = date, hours = hours, type = type, amount = amount)
        dbHelper.addRecord(record)
        
        binding.etHours.text?.clear()
        loadData()
        Toast.makeText(this, "تمت الإضافة بنجاح", Toast.LENGTH_SHORT).show()
    }

    private fun showEditSalaryDialog() {
        val builder = AlertDialog.Builder(this)
        builder.setTitle("تعديل الراتب")
        val input = EditText(this)
        input.inputType = android.text.InputType.TYPE_CLASS_NUMBER or android.text.InputType.TYPE_NUMBER_FLAG_DECIMAL
        input.setText(salaryManager.getSalary().toString())
        builder.setView(input)

        builder.setPositiveButton("حفظ") { _, _ ->
            val newSalary = input.text.toString().toDoubleOrNull() ?: 0.0
            salaryManager.saveSalary(newSalary)
            loadData()
        }
        builder.setNegativeButton("إلغاء", null)
        builder.show()
    }

    private fun showClearAllDialog() {
        AlertDialog.Builder(this)
            .setTitle("مسح الكل")
            .setMessage("هل أنت متأكد من مسح جميع السجلات؟")
            .setPositiveButton("تأكيد") { _, _ ->
                dbHelper.clearAll()
                loadData()
                Toast.makeText(this, "تم مسح جميع السجلات", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("إلغاء", null)
            .show()
    }
}
