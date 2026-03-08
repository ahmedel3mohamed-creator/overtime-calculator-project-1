package com.shoman.overtime.adapters

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.shoman.overtime.databinding.ItemOvertimeBinding
import com.shoman.overtime.models.OvertimeRecord

class OvertimeAdapter(
    private var records: MutableList<OvertimeRecord>,
    private val onDelete: (OvertimeRecord) -> Unit
) : RecyclerView.Adapter<OvertimeAdapter.ViewHolder>() {

    class ViewHolder(val binding: ItemOvertimeBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val binding = ItemOvertimeBinding.inflate(LayoutInflater.from(parent.context), parent, false)
        return ViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val record = records[position]
        with(holder.binding) {
            itemDay.text = record.day
            itemDate.text = record.date
            itemHours.text = "${record.hours} ساعة"
            itemType.text = record.type
            itemAmount.text = String.format("%.2f جنيه", record.amount)
            
            btnDelete.setOnClickListener { onDelete(record) }
        }
    }

    override fun getItemCount() = records.size

    fun updateList(newList: List<OvertimeRecord>) {
        records.clear()
        records.addAll(newList)
        notifyDataSetChanged()
    }
}
